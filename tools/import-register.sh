#!/usr/bin/env bash
#
# import-register.sh — convertit un registre numérisé des Archives départementales
# en pages web prêtes à publier, sous archives/<cote>/.
#
#   tools/import-register.sh <cote> <préfixe-source> [dossier-source]
#
# Exemples :
#   tools/import-register.sh 4E316-17 FRAD040_4E_316_17
#   tools/import-register.sh 4E316-19 FRAD040_4E_316_19 ~/Downloads
#
# Le dossier source vaut ~/Downloads par défaut. Les fichiers attendus sont
# <préfixe-source>_0001.jpg (ou .JPG), _0002… : la casse de l'extension est
# indifférente. Ils sont lus sur place : aucun original n'est copié, modifié ni
# versionné.
#
# Produit :
#   archives/<cote>/f001.jpg … fNNN.jpg    pleine page, 1600 px max, qualité 47
#   archives/<cote>/thumb/t001.jpg …       vignettes, 320 px max, qualité 60
#   archives/<cote>/index.tsv              numéro, dimensions et poids de chaque vue
#
# Les doublons de navigateur (« 0018 (1).JPG ») ne sont pas importés : ils sont
# signalés en clair au démarrage, jamais ignorés en silence.
#
# Réglages (variables d'environnement) :
#   FULL_MAX=1600  FULL_QUALITY=47  THUMB_MAX=320  THUMB_QUALITY=60
#
# La qualité 47 vient d'une mesure, pas d'un goût : à 1600 px, la qualité 72 des
# scans AD40 donne ~600 Ko par page, très au-dessus de la cible de 350 Ko. À 47,
# la moyenne tombe vers 325 Ko et l'écriture reste lisible.
#
set -euo pipefail

usage() {
  sed -n '3,29p' "$0" | sed -e 's/^# \{0,1\}//' -e '/^$/d'
  exit "${1:-1}"
}

[ $# -ge 2 ] || usage 1

COTE="$1"
PREFIX="$2"
SRC="${3:-$HOME/Downloads}"

FULL_MAX="${FULL_MAX:-1600}"
FULL_QUALITY="${FULL_QUALITY:-47}"
THUMB_MAX="${THUMB_MAX:-320}"
THUMB_QUALITY="${THUMB_QUALITY:-60}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/archives/$COTE"

command -v sips >/dev/null 2>&1 || { echo "sips introuvable : macOS requis" >&2; exit 1; }
[ -d "$SRC" ] || { echo "dossier source introuvable : $SRC" >&2; exit 1; }

# — inventaire des sources — (.JPG des exports AD40, .jpg ailleurs)
shopt -s nullglob nocaseglob
ALL=( "$SRC/${PREFIX}"_*.jpg )
shopt -u nullglob nocaseglob
[ ${#ALL[@]} -gt 0 ] || { echo "aucun fichier ${PREFIX}_*.jpg (ou .JPG) dans $SRC" >&2; exit 1; }

FILES=()
IGNORED=()
shopt -s nocasematch
for f in "${ALL[@]}"; do
  b="$(basename "$f")"
  if [[ "$b" =~ ^${PREFIX}_[0-9]+\.jpg$ ]]; then
    FILES+=( "$f" )
  else
    IGNORED+=( "$b" )
  fi
done
shopt -u nocasematch

N=${#FILES[@]}
[ "$N" -gt 0 ] || { echo "aucune vue numérotée pour $PREFIX" >&2; exit 1; }
if [ "$N" -gt 999 ]; then
  echo "attention : $N vues, la numérotation sur 3 chiffres ne suffit plus" >&2
fi

echo "Registre $COTE — $N vues à importer depuis $SRC"
if [ ${#IGNORED[@]} -gt 0 ]; then
  echo "  ignorés (doublons de navigateur, non numérotés) : ${IGNORED[*]}"
fi

# — sortie : on repart d'un dossier propre pour que la reprise soit idempotente —
mkdir -p "$OUT/thumb"
removed=$(find "$OUT" -maxdepth 1 -name 'f[0-9][0-9][0-9].jpg' | wc -l | tr -d ' ')
removed_thumb=$(find "$OUT/thumb" -maxdepth 1 -name 't[0-9][0-9][0-9].jpg' | wc -l | tr -d ' ')
if [ "$removed" != 0 ] || [ "$removed_thumb" != 0 ]; then
  echo "  remplacement de $removed page(s) et $removed_thumb vignette(s) déjà présentes"
  find "$OUT" -maxdepth 1 -name 'f[0-9][0-9][0-9].jpg' -delete
  find "$OUT/thumb" -maxdepth 1 -name 't[0-9][0-9][0-9].jpg' -delete
fi

printf 'vue\tlargeur\thauteur\tpoids_page\tpoids_vignette\n' > "$OUT/index.tsv"

# — encodage —
# Une qualité fixe ne suffit pas : les vues denses d'un même registre pèsent le
# double des vues claires. On part de la qualité nominale et on descend d'un cran
# tant que la cible de poids n'est pas tenue. Les pages légères gardent donc la
# meilleure qualité possible.
PAGE_MAX_BYTES="${PAGE_MAX_BYTES:-350000}"
THUMB_MAX_BYTES="${THUMB_MAX_BYTES:-25000}"

encode_page() {
  local src="$1" out="$2" q
  for q in "$FULL_QUALITY" 42 38 34 30; do
    sips -Z "$FULL_MAX" -s format jpeg -s formatOptions "$q" "$src" --out "$out" >/dev/null
    if [ "$(stat -f%z "$out")" -le "$PAGE_MAX_BYTES" ]; then return 0; fi
  done
  echo "  vue au-dessus de la cible après compression maximale : $(basename "$src")" >&2
}

encode_thumb() {
  local src="$1" out="$2" q
  for q in "$THUMB_QUALITY" 52 46; do
    sips -Z "$THUMB_MAX" -s format jpeg -s formatOptions "$q" "$src" --out "$out" >/dev/null
    if [ "$(stat -f%z "$out")" -le "$THUMB_MAX_BYTES" ]; then return 0; fi
  done
}

# — conversion —
i=0
for f in "${FILES[@]}"; do
  i=$((i + 1))
  n=$(printf '%03d' "$i")
  page="$OUT/f$n.jpg"
  thumb="$OUT/thumb/t$n.jpg"

  encode_page "$f" "$page"
  encode_thumb "$f" "$thumb"

  dims=$(sips -g pixelWidth -g pixelHeight "$thumb" | awk '/pixelWidth/{w=$2} /pixelHeight/{h=$2} END{print w"\t"h}')
  printf '%s\t%s\t%s\t%s\n' "$n" "$dims" "$(stat -f%z "$page")" "$(stat -f%z "$thumb")" >> "$OUT/index.tsv"

  if [ $((i % 25)) -eq 0 ]; then echo "  $i / $N"; fi
done

# — bilan —
total=$(du -sk "$OUT" | awk '{print $1}')
over_page=$(awk -F'\t' -v m="$PAGE_MAX_BYTES" 'NR>1 && $4>m' "$OUT/index.tsv" | wc -l | tr -d ' ')
over_thumb=$(awk -F'\t' -v m="$THUMB_MAX_BYTES" 'NR>1 && $5>m' "$OUT/index.tsv" | wc -l | tr -d ' ')
max_page=$(awk -F'\t' 'NR>1 && $4>m{m=$4} END{print m}' "$OUT/index.tsv")
max_thumb=$(awk -F'\t' 'NR>1 && $5>m{m=$5} END{print m}' "$OUT/index.tsv")
avg_page=$(awk -F'\t' 'NR>1{s+=$4;n++} END{printf "%d", s/n}' "$OUT/index.tsv")

echo "Terminé : $i vues dans archives/$COTE/"
echo "  dossier        : $((total / 1024)) Mo"
echo "  page           : moyenne $((avg_page / 1024)) Ko, max $((max_page / 1024)) Ko ($over_page au-dessus de la cible)"
echo "  vignette       : max $((max_thumb / 1024)) Ko ($over_thumb au-dessus de la cible)"

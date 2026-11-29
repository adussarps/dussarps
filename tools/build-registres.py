#!/usr/bin/env python3
"""Régénère les sections de registres.html à partir des dossiers archives/<cote>/.

Chaque registre importé par tools/import-register.sh laisse un index.tsv
(numéro, dimensions et poids de chaque vue). Ce script en tire la grille de
vignettes de la page, entre les deux marqueurs REGISTRES:DEBUT / REGISTRES:FIN.

    python3 tools/build-registres.py

Pour ajouter un registre : l'importer, l'ajouter à REGISTERS ci-dessous, relancer.
"""
import csv
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = ROOT / "registres.html"
BEGIN = "<!-- REGISTRES:DEBUT"
END = "<!-- REGISTRES:FIN -->"

# Métadonnées éditoriales : ce que la page dit du registre, en plus de ses vues.
REGISTERS = [
    {
        "id": "4E316-17",
        "cote": "4 E 316/17",
        "titre": "Naissances de Tilh, 1890-1909",
        "nature": "naissances",
        "periode": "1890-1909",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "4E316-19",
        "cote": "4 E 316/19",
        "titre": "Mariages de Tilh, 1890-1909",
        "nature": "mariages",
        "periode": "1890-1909",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "4E316-20",
        "cote": "4 E 316/20",
        "titre": "Décès de Tilh, 1890-1909",
        "nature": "décès",
        "periode": "1890-1909",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "4E316-23",
        "cote": "4 E 316/23",
        "titre": "Décès de Tilh, 1910-1921",
        "nature": "décès",
        "periode": "1910-1921",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "4E316-24",
        "cote": "4 E 316/24",
        "titre": "État civil de Tilh, 1922-1927",
        "nature": "naissances, mariages et décès",
        "periode": "1922-1927",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "6M176-1921",
        "cote": "6 M 176",
        "titre": "Recensement de population de Tilh, 1921",
        "nature": "recensement",
        "periode": "1921",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "6M105-1819",
        "cote": "6 M 105",
        "titre": "Recensement de population de Tilh, 1819",
        "nature": "recensement",
        "periode": "1819",
        "depot": "Archives départementales des Landes",
    },
    {
        "id": "6M86-1807",
        "cote": "6 M 86",
        "titre": "Recensement de Rivière-Saas-et-Gourby, 1807",
        "nature": "recensement",
        "periode": "1807",
        "depot": "Archives départementales des Landes",
    },
]


def read_index(reg_dir):
    """Vues du registre : (numéro, largeur, hauteur) de chaque vignette."""
    index = reg_dir / "index.tsv"
    if not index.is_file():
        sys.exit(f"index.tsv absent : {index} (lancer tools/import-register.sh)")
    with index.open(encoding="utf-8") as fh:
        rows = [
            (r["vue"], int(r["largeur"]), int(r["hauteur"]))
            for r in csv.DictReader(fh, delimiter="\t")
        ]
    if not rows:
        sys.exit(f"index.tsv vide : {index}")
    return rows


def build_section(reg):
    reg_dir = ROOT / "archives" / reg["id"]
    rows = read_index(reg_dir)

    pages = sorted(reg_dir.glob("f[0-9][0-9][0-9].jpg"))
    if len(pages) != len(rows):
        sys.exit(
            f"{reg['id']} : {len(pages)} pages sur disque contre {len(rows)} lignes d'index"
        )

    n = len(rows)
    out = [
        f'<section class="wrap" id="{reg["id"]}" data-base="archives/{reg["id"]}"',
        f'         data-count="{n}" data-cote="{reg["cote"]}">',
        f'  <h2>{reg["titre"]}</h2>',
        f'  <p class="sub">Cote {reg["cote"]} · {reg["nature"]}, {reg["periode"]} · {n} vues</p>',
        '  <div class="thumbs">',
    ]
    for vue, w, h in rows:
        i = int(vue) - 1
        out.append(
            f'    <button type="button" class="thumb" data-i="{i}">'
            f'<img src="archives/{reg["id"]}/thumb/t{vue}.jpg" width="{w}" height="{h}"'
            f' loading="lazy" decoding="async"'
            f' alt="Vue {int(vue)} du registre {reg["cote"]}">'
            f'<span class="num">{int(vue)}</span></button>'
        )
    out += [
        "  </div>",
        f'  <p class="source">{reg["depot"]}, cote {reg["cote"]}, reproduction pour la recherche.</p>',
        "</section>",
    ]
    return "\n".join(out), n


def main():
    html = PAGE.read_text(encoding="utf-8")
    start = html.find(BEGIN)
    end = html.find(END)
    if start == -1 or end == -1 or end < start:
        sys.exit("marqueurs REGISTRES:DEBUT / REGISTRES:FIN introuvables")

    sections = []
    total = 0
    for reg in REGISTERS:
        block, n = build_section(reg)
        sections.append(block)
        total += n
        print(f'{reg["id"]:<10} {n:>4} vues  {reg["cote"]}')

    body = "\n".join(sections)
    new = html[:start] + BEGIN + " — région écrite par tools/build-registres.py -->\n" + body + "\n" + html[end:]
    PAGE.write_text(new, encoding="utf-8")
    print(f"registres.html : {len(REGISTERS)} sections, {total} vues")


if __name__ == "__main__":
    main()

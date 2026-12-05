import type { BadgeStatus, BranchLink, OpenQuestion } from "./types.ts"

export type BranchBlock =
  | { readonly type: "p"; readonly html: string }
  | { readonly type: "ul"; readonly items: ReadonlyArray<string> }
  | { readonly type: "ol"; readonly items: ReadonlyArray<string> }

export interface BranchItem {
  readonly id: string
  readonly titleHtml: string
  readonly period: string
  readonly badges: ReadonlyArray<{ readonly status: BadgeStatus; readonly label: string }>
  readonly defaultOpen: boolean
  readonly blocks: ReadonlyArray<BranchBlock>
  readonly hypothesisBox?: ReadonlyArray<string>
  readonly links: ReadonlyArray<BranchLink>
}

export const BRANCHES: ReadonlyArray<BranchItem> = [
  {
    "id": "branch-1",
    "titleHtml": "Saint-Girons-en-Béarn",
    "period": "1729–1891",
    "badges": [
      {
        "status": "acte",
        "label": "Acte lu"
      },
      {
        "status": "indexe",
        "label": "Tables décennales"
      }
    ],
    "defaultOpen": true,
    "blocks": [
      {
        "type": "p",
        "html": "Dans le registre paroissial de Saint-Girons-en-Béarn (<code>GG 1</code>, microfilm <code>5Mi479/1</code> vue 7), le foyer de <b>Daniel Desarps « du plas » × Marie de Rotter</b> est attesté dès 1729 par le baptême puis la sépulture de leur fils Estienne. Entre 1738 et 1750, un <b>Desarps prêtre</b> (« Desarps pbre ») signe régulièrement dans le même registre."
      },
      {
        "type": "p",
        "html": "Après une lacune révolutionnaire, le nom reparaît à l'état civil le 9 novembre 1816 avec la naissance de <b>Catherine Dessarps</b> (<code>5Mi479/1</code> vue 318, acte n° 6), fille de <b>Jean Dessarps</b>, laboureur illettré de 46 ans, et de <b>Jeanne Guicheray</b>. Les tables décennales comptent <b>27 occurrences</b> jusqu'en 1891 (alternant <i>Dessarps</i> et <i>Desarps</i>, sans aucun <i>Dussarps</i>), dont <b>Dessarps Deyre Arnaud</b>, soldat mort au Mexique, acte transcrit en 1864."
      }
    ],
    "links": [
      {
        "label": "Voir la vue 1729 dans la liseuse",
        "docIdx": 0
      },
      {
        "label": "Voir l'acte 1816 dans la liseuse",
        "docIdx": 3
      }
    ]
  },
  {
    "id": "branch-2",
    "titleHtml": "La branche de cour <i>Desarps d'Arracq</i> et le poète « M. Desarps »",
    "period": "1710–1824",
    "badges": [
      {
        "status": "acte",
        "label": "Établi"
      },
      {
        "status": "presse",
        "label": "BnF / AN"
      },
      {
        "status": "indexe",
        "label": "Indexé"
      }
    ],
    "defaultOpen": true,
    "blocks": [
      {
        "type": "ul",
        "items": [
          "<b>Jean de Sarps</b> (~1685–1742) : banquier à Paris et pourvoyeur de la Reine, marié à Marie-Thérèse Chauchet (contrat du 22 novembre 1710, AN <code>MC/LXV/172</code>) ; achète en <b>1720</b> la <b>caverie d'Arracq</b>, située à <b>Tilh même</b> (ancien canton d'Amou, actuels lieux-dits <i>Arracq</i> et <i>Moulin d'Arracq</i>, route d'Ossages — ce dernier à exactement <b>390 mètres à vol d'oiseau</b> de la métairie du <i>Tolou</i> à Ossages).",
          "<b>Jean-François Desarps d'Arracq</b> (~1720/21 – mort à <b>Tilh</b> le 17 juin 1784) : leur fils, marié à Paris (Saint-Eustache) le 7 janvier 1752 avec Charlotte de La Balle (<code>AN MC/ET/CXIII/367</code>), valet de chambre ordinaire du roi. En <b>1783</b>, il adresse à l'<b>Académie royale des sciences</b> un mémoire de six bifeuillets sur une <b>écluse à cuve flottante</b> (<a href=\"https://www.inventaire-condorcet.com/Inventaire/Correspondance?ID=790\" target=\"_blank\" rel=\"noopener\">lettre du 22 janvier 1783, Inventaire Condorcet ID 790</a>), suivi d'une relance personnelle à <b>Condorcet</b> le <b>8 février 1783</b> (<a href=\"https://www.inventaire-condorcet.com/Inventaire/Correspondance?ID=637\" target=\"_blank\" rel=\"noopener\">ID 637</a> ; notice biographique ID 306).",
          "<b>Jean-Louis de Sarps / Desarps</b> (né le <b>5 février 1769 à Versailles</b>, paroisse Notre-Dame — mort le <b>19 octobre 1824 à Melun</b>) : son fils. À 20 ans, il est <b>colonel de la Garde nationale d'Amou</b> et reçoit à Paris le <b>certificat signé Bailly et Lafayette</b> à la Fête de la Fédération du <b>14 juillet 1790</b> ; il s'illustre dans les <b>courses landaises dès 1791</b> et épouse la <b>nièce du curé de Pomarez guillotiné en 1794</b>. Il vend la caverie d'Arracq en <b>1803</b> pour 55 000 F, figure dans un dossier d'émigré aux Archives nationales (<code>F/7/5196/2</code>), fréquente le <b>cercle littéraire de Campenon, Sainte-Beuve et Bernardin de Saint-Pierre</b>, puis est recensé à Dax en 1819 (<code>6 M 102</code>, 50 ans, directeur des contributions indirectes, épouse Marie Hippolyte Castellan, enfants Clémence, Anne Judith dite <b>Nancy</b> — mal indexée « Narcisse » en 1807 — et Auguste, officier). <span class=\"badge acte\">Établi</span> Il est formellement identifié comme le <b>poète « M. Desarps »</b> (1810–1820), auteur de <i>Mon retour à Versailles, lieu de ma naissance</i> (<code>ark:/12148/bpt6k63714135</code>) et de l'<i>Épître en vers sur les emplois de finance</i> (<code>ark:/12148/bpt6k6371407f</code>) (abbé A. Degert, <i>Bulletin de la Société de Borda</i>, 1897, p. 1–16 ; BnF Catalogue général t. 38 ; AN <code>Y5126A</code>)."
        ]
      },
      {
        "type": "p",
        "html": "<span class=\"badge acte\">Établi</span> <b>Statut nobiliaire réel (aucune noblesse héréditaire prouvée) :</b> la lignée relève de la <b>bourgeoisie de robe chalossaise</b> — d'Arnaud Dessarps (~1600–† 1694 à Ossages, notaire royal à Castelnau-Chalosse) à Jean Dessarps, praticien — enrichie à Paris dans la <b>banque et les marchés de pourvoierie</b> des Maisons de la Reine et de la Dauphine (Arrêts du Conseil d'État de <a href=\"https://gallica.bnf.fr/ark:/12148/btv1b86122998\" target=\"_blank\" rel=\"noopener\">1752</a>, Gallica <code>ark:/12148/btv1b86122998</code>, et de 1755 — activité dérogeante), puis agrégée socialement à la noblesse sans anoblissement héréditaire. Trois preuves convergent :"
      },
      {
        "type": "ol",
        "items": [
          "<b>Terre noble sans anoblissement :</b> l'achat en <b>1720</b> de la caverie d'Arracq à Tilh (au sieur de Lalanne, baron de Castelnau-Chalosse) n'anoblit pas un roturier (Ordonnance de Blois, 1579, art. 258 ; Tilh relève de la sénéchaussée des Lannes en Guyenne, et non des États de Béarn).",
          "<b>Office commensal viager :</b> la charge de valet de chambre ordinaire du Roi exercée par Jean-François — premier de la lignée qualifié d'<i>écuyer</i> (<code>AN Y5126A</code>) — ne confère, depuis l'<b>arrêt du Conseil du 5 mai 1699</b>, qu'une <b>noblesse personnelle et viagère, non transmissible</b> (M. Da Vinha, 2003–2004).",
          "<b>Absence des répertoires et assemblées :</b> la famille est absente du <a href=\"https://archive.org/details/cahieretpouvoir00lann\" target=\"_blank\" rel=\"noopener\"><i>Cahier de la Noblesse de la sénéchaussée des Lannes</i></a> (31 mars 1789, exigeant la « noblesse acquise & transmissible »), de d'Hozier (1696), O'Gilvy, Chaix d'Est-Ange et Rietstap ; aucune armoirie ni maintenue n'a été trouvée."
        ]
      },
      {
        "type": "p",
        "html": "<span class=\"badge acte\">Établi</span> <b>Retour à la signature « Desarps » après 1792 :</b> l'abbé Degert relève sur les papiers familiaux (<i>Bulletin de la Société de Borda</i>, 1897, p. 2 n. 2) : <i>« Jusqu'en 1792, notre poète signera lui aussi \"de Sarps d'Arracq écuyer\". Depuis la Révolution, il ne signe plus que \"Desarps\". »</i> Après août 1792 (menace d'inscription sur la liste des émigrés, <code>AN F/7/5196/2</code>), il abandonne particule, nom de terre et qualité d'écuyer, et conserve ce nom simple <b><code>Desarps</code></b> jusque sous la Restauration (publications de 1814–1820 et recensement de Dax de 1819, <code>6 M 102</code>), ce qui confirme l'absence de titre héréditaire revendicable."
      }
    ],
    "hypothesisBox": [
      "<span class=\"badge hypothese\">Hypothèse</span> <b>Lien éventuel avec la lignée directe (non démontré) :</b>",
      "<i>Indices favorables à une origine commune lointaine (XVII<sup>e</sup> siècle) :</i> la caverie d'Arracq est située à Tilh même, route d'Ossages — son <b>Moulin d'Arracq</b> se trouve à exactement <b>390 mètres à vol d'oiseau</b> de la métairie du <i>Tolou</i> (Ossages), sur l'axe direct des deux villages de la lignée directe (Ossages 1752–1853, puis Tilh 1858–1926) ; le patronyme est concentré dans un rayon de 15 km ; l'achat d'Arracq en 1720 intervient alors que des <i>Desarps</i> sont attestés à Tilh dès 1681.",
      "<i>Limites :</i> le dépouillement complet des 58 fiches de la généalogie descendante d'Arnaud Dessarps (1600–1694) établie par Cyril Delmas-Marsalet (CGL, 2016) n'établit aucun lien avec les métayers d'Ossages ; un nom de maison (<code>de Sarps</code>) peut aussi être porté par des foyers distincts ; le contrat de mariage parisien du 22 novembre 1710 (<code>AN MC/LXV/172</code>) reste à consulter."
    ],
    "links": [
      {
        "label": "Inventaire Condorcet (ID 306)",
        "href": "https://www.inventaire-condorcet.com/Inventaire/Personnes_institutions?ID=306",
        "external": true
      },
      {
        "label": "Lettre à l'Académie des sciences (1783, ID 790)",
        "href": "https://www.inventaire-condorcet.com/Inventaire/Correspondance?ID=790",
        "external": true
      },
      {
        "label": "Relance à Condorcet (8 fév. 1783, ID 637)",
        "href": "https://www.inventaire-condorcet.com/Inventaire/Correspondance?ID=637",
        "external": true
      },
      {
        "label": "Gallica — Arrêt du Conseil d'État (1752)",
        "href": "https://gallica.bnf.fr/ark:/12148/btv1b86122998",
        "external": true
      },
      {
        "label": "Archive.org — Cahier de la Noblesse des Lannes (1789)",
        "href": "https://archive.org/details/cahieretpouvoir00lann",
        "external": true
      },
      {
        "label": "Gallica — Mon retour à Versailles",
        "href": "https://gallica.bnf.fr/ark:/12148/bpt6k63714135",
        "external": true
      },
      {
        "label": "Gallica — Épître sur les emplois de finance",
        "href": "https://gallica.bnf.fr/ark:/12148/bpt6k6371407f",
        "external": true
      }
    ]
  },
  {
    "id": "branch-3",
    "titleHtml": "Les métayers d'Ossages et le foyer Pierre Dessarps",
    "period": "1781–1921",
    "badges": [
      {
        "status": "acte",
        "label": "Acte lu"
      },
      {
        "status": "indexe",
        "label": "Cousinage établi (index)"
      }
    ],
    "defaultOpen": false,
    "blocks": [
      {
        "type": "p",
        "html": "Ossages constitue le premier réservoir rural du nom dans l'index des recensements des Landes : <b>42 Dessarps</b> en 1819 (<code>6 M 105</code>, répartis comme <i>colons</i> sur six domaines : le Guinlé, le Tolou, le Petit Lahitte, Lescloupé, Saint-Alaudy et le Cammas) et <b>52 individus au total</b> de 1819 à 1936, tous orthographiés <i>Dessarps</i>."
      },
      {
        "type": "p",
        "html": "<b>Cousinage germain établi (indexation croisée) :</b> la remontée à Ossages rattache directement le foyer de Pierre Dessarps à la lignée directe via le couple <b>Jean Pierre Desarps (1753) × Marie Dutilh</b> (mariés en février 1781 à Ossages, colons au Petit Lahitte en 1819). Leur fils <b>Jean (né en 1782)</b>, colon au Tolou et époux de Françoise Bergès, est l'ancêtre direct de Jean Dussarps (1815–1895) × Jeanne Victor ; leur autre fils <b>Jean (né en 1786)</b>, colon au Petit Lahitte et époux de Marguerite Guichemerre, est le père de <b>Jean Dessarps × Catherine Tastet</b> (mariés en 1842) et le grand-père de <b>Pierre Dessarps</b> (né en 1850 à Ossages)."
      },
      {
        "type": "p",
        "html": "Un siècle plus tard, au recensement de Tilh de 1921 (<code>6 M 176</code>, pages 36–37, ménage n° 50), ce même <b>Pierre Dessarps</b> (71 ans, né à Ossages) vit au village avec son fils Jean-Léon (35 ans, né à Ossages) et sa belle-fille née à <b>Bonnut</b> : il n'était pas le frère de Jean Dussarps (né en 1858, ménage n° 31), mais son cousin issu de germain."
      }
    ],
    "links": [
      {
        "label": "Voir Tilh 1921 (ménage 50) dans la liseuse",
        "docIdx": 16
      },
      {
        "label": "Ouvrir le registre 6 M 176",
        "href": "registres.html#6M176-1921",
        "external": false
      }
    ]
  },
  {
    "id": "branch-4",
    "titleHtml": "Rivière-Saas-et-Gourby",
    "period": "1807–1936",
    "badges": [
      {
        "status": "acte",
        "label": "Acte lu"
      },
      {
        "status": "indexe",
        "label": "Indexé"
      }
    ],
    "defaultOpen": false,
    "blocks": [
      {
        "type": "p",
        "html": "En 1807 (<code>6 M 86</code>, ménage n° 205), <b>Bernard Dussarps</b>, 44 ans, est recensé comme laboureur, « vigneron métayer de Jean Darricau », entré dans la commune deux ans plus tôt (vers 1805), avec Jeanne (30 ans) et trois enfants : Iroise (8 ans), Fabien (3 ans) et Jeanne (1 an)."
      },
      {
        "type": "p",
        "html": "Dans la même commune s'établit ensuite une lignée de <b>meuniers</b> (Bertrand en 1819, Jean Baptiste en 1911) et de <b>boulangers</b> (Victor, Marcel, Jean, Jeanne et Lucie entre 1911 et 1936) : 25 individus recensés au total, tous porteurs de la graphie <i>Dussarps</i>."
      }
    ],
    "links": [
      {
        "label": "Voir Rivière 1807 (6 M 86) dans la liseuse",
        "docIdx": 17
      },
      {
        "label": "Ouvrir le registre 6 M 86",
        "href": "registres.html#6M86-1807",
        "external": false
      }
    ]
  },
  {
    "id": "branch-5",
    "titleHtml": "La particule <code>de Sarps</code> et le foyer de Bonnut",
    "period": "1690–1990",
    "badges": [
      {
        "status": "acte",
        "label": "Acte lu"
      },
      {
        "status": "indexe",
        "label": "Indexé"
      }
    ],
    "defaultOpen": false,
    "blocks": [
      {
        "type": "p",
        "html": "À Tilh, un même acte de <b>1690</b> est doublement indexé dans Généalogie du Bas Adour sous <i>SARPS (de) Jeanne</i> et <i>DESARPS Jeanne</i> (on retrouve aussi « jeanne de sarps » à Saint-Jean-de-Lier en 1735 et « margueritte de sarps » à Téthieu en 1769). En Gascogne et en Béarn au XVII<sup>e</sup> siècle, la préposition « de » désigne la maison (<i>ostau</i>) ou le lieu-dit d'origine, non un titre de noblesse ; elle se soude ensuite au nom pour donner <i>Desarps</i>, <i>Dessarps</i> ou <i>Dussarps</i>."
      },
      {
        "type": "p",
        "html": "Côté béarnais, les registres paroissiaux de <b>Bonnut</b> (AD64 <code>5Mi135/1</code>) attestent un témoin <i>Pierre Desarp</i> dès le <b>18 avril 1690</b> (<code>v1510</code>), puis un foyer venu de <b>Saint-Boès en Béarn</b> (<i>Jean de Sarps dit Peiré</i> × <i>Marguerite de Vergés</i>, 27 décembre 1692, <code>v1531</code>) et une alliance <b>Sousleis × de Sarps</b> le <b>5 février 1698</b> (<code>v1568</code> : <i>Pierre de Sousleis dit Duthen</i> — parrain de Pierre de Sousleis d'Arnauton en 1692 — épouse <i>Catherine de Sarps dite du Peiré</i> ; baptême de leur fils Jean le 15 octobre 1698, <code>v1572</code>). Le foyer de Bonnut perdure jusqu'en 1990 (avec <i>DUSARPS</i> dès 1704, puis essaimage vers Puyoô, Ramous, Orthez et Baigts-de-Béarn), sans lien filiatif prouvé avec la lignée directe d'Ossages–Tilh."
      }
    ],
    "links": []
  },
  {
    "id": "branch-6",
    "titleHtml": "L'horizon médiéval : le Béarn de Gaston Fébus (1385)",
    "period": "1385",
    "badges": [
      {
        "status": "presse",
        "label": "Source imprimée"
      }
    ],
    "defaultOpen": false,
    "blocks": [
      {
        "type": "p",
        "html": "Le <i>Dénombrement général des maisons de la vicomté de Béarn en 1385</i> (manuscrit <code>AD64 306 E</code>, publié par Paul Raymond en 1873/1874) recense maison par maison <b>407 communautés béarnaises</b> sur 176 pages de relevés (181 pages avec la table des noms de lieu)."
      },
      {
        "type": "p",
        "html": "<b>Résultat du dépouillement complet (176 p.) :</b> <b>0 occurrence</b> de <i>Sarps / Desarps</i>, <i>Sousleys / Sosleys</i>, <i>Lavignotte</i> ou <i>Victor</i> dans tout le Béarn de 1385 (les seules occurrences de la chaîne <i>sarp</i> renvoient au village de <i>Sarpourenx</i>, pp. 3–4, 11, 67 et 72)."
      },
      {
        "type": "ul",
        "items": [
          "<b>Maslacq</b> (<i>Maslac</i>, pp. 2–3, vues 120–121 ; 1<sup>er</sup> village recensé le 3 octobre 1385, <b>64 <i>foecs vius</i> / 88 entrées</b>) : aucun de ces patronymes n'y apparaît.",
          "<b>Saint-Boès</b> (<i>Somboeys</i>, pp. 16–17, vues 134–135 ; <b>37 <i>foecs vius</i></b> et 7 <i>ostaus</i> sans feu) et <b>Baigts-de-Béarn</b> (<i>Bags</i>, p. 17, vue 135 ; <b>45 <i>foecs vius</i></b> et 14 sans feu) : aucun de ces patronymes n'y figure (l'<i>ostau de La Peyre</i> cité p. 16 appartient à la commune voisine de Salles-Mongiscard, non à Saint-Boès).",
          "<b>Bonnut</b> (alors en Chalosse, hors Béarn ; absente de la table p. 178, l'unique <i>Arnautolo de Bonut</i> des pp. 40–41 étant à Arette en Barétous) et <b>Saint-Girons-en-Béarn</b> (absente de la table p. 181 ; l'<i>abat de Sent-Girontz</i> des pp. 70–71 relève du fief homonyme d'Abos) sont absents du registre."
        ]
      },
      {
        "type": "p",
        "html": "<b>Interprétation :</b> ce silence confirme l'ancrage médiéval <b>chalossais</b> (Landes, duché d'Aquitaine au XIV<sup>e</sup> siècle) des patronymes <i>de Sarps</i> et <i>Sousleys</i>. Par méthode, même un nom d'<i>ostau</i> attesté en 1385 documenterait l'ancienneté de la maison, non une filiation biologique continue jusqu'en 1690."
      }
    ],
    "links": [
      {
        "label": "ÖNB Digital — Visionneuse (vues 119–299 = pp. 1–181)",
        "href": "https://viewer.onb.ac.at/ABO_+Z283249501",
        "external": true
      },
      {
        "label": "ÖNB Digital — Permalien (+Z283249501)",
        "href": "https://data.onb.ac.at/ABO/+Z283249501",
        "external": true
      }
    ]
  }
]

export const FIGURES_ANECDOTES: ReadonlyArray<BranchItem> = [
  {
    "id": "anecdote-paul-desarps",
    "titleHtml": "Paul Desarps (1882–1968), boulanger et maire communiste de Tilh",
    "period": "1882–1968 · Lignée tilhoise distincte",
    "badges": [
      {
        "status": "acte",
        "label": "Acte lu"
      },
      {
        "status": "presse",
        "label": "Le Maitron"
      }
    ],
    "defaultOpen": true,
    "blocks": [
      {
        "type": "p",
        "html": "Né à Tilh le 28 juin 1882 et décédé dans la même commune le 28 février 1968, <b>Paul Desarps</b> est artisan-boulanger au bourg et <b>maire communiste de Tilh</b> de mai 1925 à septembre 1939, puis de septembre 1944 à mai 1945. Élu en mai 1925 à la tête d'une liste de métayers — municipalité décrite comme <i>« fille des mouvements agraires de 1920 »</i> (<i>Le Maitron</i>) —, il fait de Tilh le <b>deuxième bastion communiste des Landes</b>."
      },
      {
        "type": "p",
        "html": "<b>Branche distincte de la lignée directe :</b> les registres locaux de Tilh identifient directement ses parents. Son père, <b>Jean Desarps</b> (né à Tilh le 10 avril 1839, mort le 16 août 1921, <code>4 E 316/23</code> vue 73, acte n° 19), boulanger à la maison <i>Guiraout / Guiraut</i> au bourg (recensement 1921 p. 3), est fils de <i>Jacques Desarps × Jeanne Lamariane</i> et époux de <i>Jeanne-Antoinette Sarramaigna</i> : une souche tilhoise distincte de la lignée directe venue d'Ossages."
      },
      {
        "type": "p",
        "html": "<b>Autres signatures municipales et curiosité d'état civil à Tilh :</b> avant lui, deux homonymes exercent la fonction d'adjoint au maire — <b>Théodore Dessarps</b> (dès 1891, qui célèbre le mariage Gaïts × Dubroca en 1897) et <b>Éleuthère Dessarps</b> (adjoint délégué en 1914–1916 puis en 1920, qui célèbre le mariage d'Irma Dussarps). Dans le même fonds, sur l'acte de décès de <i>Jean Dessarps</i> du <b>7 août 1899</b> (<code>4 E 316/20</code>, vue 68, acte n° 15), le greffier insère cette incise manuscrite révélatrice de la fluidité orthographique : <i>« son père avait signé Dusarps sur l'acte de naissance »</i>."
      }
    ],
    "links": [
      {
        "label": "Notice Paul Desarps — Le Maitron",
        "href": "https://maitron.fr/desarps-paul/",
        "external": true
      },
      {
        "label": "Wikipédia — Paul Desarps",
        "href": "https://fr.wikipedia.org/wiki/Paul_Desarps",
        "external": true
      }
    ]
  },
  {
    "id": "anecdote-paul-charlotte-dussarps",
    "titleHtml": "Paul Dussarps († 1956, Mines) et Charlotte Dussarps-Wattellier (1875–1935)",
    "period": "1875–1956 · Deux Chevaliers de la Légion d'honneur",
    "badges": [
      {
        "status": "officiel",
        "label": "Légion d'honneur"
      },
      {
        "status": "hypothese",
        "label": "Hypothèse (origine Dax)"
      }
    ],
    "defaultOpen": true,
    "blocks": [
      {
        "type": "p",
        "html": "Homonymes parisiens et picards distincts de la lignée directe, <b>Paul Dussarps</b> et son épouse <b>Charlotte Dussarps-Wattellier</b> forment un couple de <b>deux Chevaliers de la Légion d'honneur</b> :"
      },
      {
        "type": "ul",
        "items": [
          "<b>Paul Dussarps</b> (décédé le 23 mai 1956) : adjoint technique principal des <b>Mines à Paris</b>, nommé chevalier de la Légion d'honneur par décret du <b>11 mars 1930</b> (Grande Chancellerie de la Légion d'honneur, fiche <code>710296</code>).",
          "<b>Charlotte Dussarps-Wattellier</b> (1875–1935) : l'une des toutes premières <b>inspectrices générales des écoles maternelles</b> en France, également chevalier de la Légion d'honneur. L'<b>École maternelle Charlotte-Dussarps</b> à <b>Maignelay-Montigny</b> (Oise) conserve sa mémoire (<i>Société historique de Maignelay-Montigny</i>, <i>Bulletin</i> n° 10, 2001)."
        ]
      }
    ],
    "hypothesisBox": [
      "<span class=\"badge hypothese\">Hypothèse</span> <b>Origine dacquoise à vérifier :</b> Paul Dussarps correspond très probablement à <b>Paul Dussarps</b>, né à <b>Dax le 4 janvier 1867</b> (index FamilySearch, fils de <i>Mathieu Dussarps × Rosine Thévenin</i>, et frère aîné de <i>Maurice Paul Dussarps</i>, né le 19 juillet 1880 à Dax). Cette identité reste à confirmer par la consultation de son dossier dans la base Léonore."
    ],
    "links": [
      {
        "label": "Grande Chancellerie — Fiche Paul Dussarps (710296)",
        "href": "https://archives.legiondhonneur.fr/rechercher/liste-unique-des-decores-publique?detail=710296",
        "external": true
      }
    ]
  },
  {
    "id": "anecdote-jean-dussarps-1944",
    "titleHtml": "Jean Dussarps (1914–1944), cheminot et résistant FFI à la Libération de Paris",
    "period": "1914–1944 · Fortin de la Huchette",
    "badges": [
      {
        "status": "presse",
        "label": "Le Maitron / SHD"
      },
      {
        "status": "hypothese",
        "label": "Hypothèse (foyer Dax)"
      }
    ],
    "defaultOpen": false,
    "blocks": [
      {
        "type": "p",
        "html": "Né le <b>9 mai 1914 à Montpellier</b>, fils de <i>Maurice Dussarps</i> et de <i>Thérèse Serge</i>, <b>Jean Pierre Paul Marie Maurice Dussarps</b> est cheminot SNCF à <b>Blaisy-Bas</b> (Côte-d'Or) et <b>passeur sur la ligne de démarcation</b> dès septembre 1942 (dossiers SHD <code>GR 16 P 205347</code> et <code>AC 21 P 178306</code> ; notice <i>Le Maitron</i>)."
      },
      {
        "type": "p",
        "html": "Engagé dans les Forces françaises de l'intérieur lors de la <b>Libération de Paris</b>, il est tué le <b>24 août 1944</b> sur la barricade du <b>Fortin de la Huchette</b> (Paris V<sup>e</sup>) alors qu'il partait chercher des munitions à la Préfecture de police. Son nom est gravé sur deux plaques commémoratives : <b>place du Petit-Pont</b> (Paris IV<sup>e</sup>) et en <b>gare de Blaisy-Bas</b>."
      }
    ],
    "hypothesisBox": [
      "<span class=\"badge hypothese\">Hypothèse</span> <b>Rattachement éventuel au foyer de Dax :</b> son père <i>Maurice</i> pourrait correspondre à <b>Maurice Paul Dussarps</b>, né à Dax le 19 juillet 1880 (fils de <i>Mathieu Dussarps × Rosine Thévenin</i>, frère présumé de Paul Dussarps des Mines). Lien non établi sans l'acte de naissance de 1914 à Montpellier ; branche distincte de la lignée directe."
    ],
    "links": [
      {
        "label": "Notice Jean Dussarps — Le Maitron",
        "href": "https://maitron.fr/dussarps-jean-pierre-paul-marie-maurice/",
        "external": true
      }
    ]
  },
  {
    "id": "anecdote-soldats-religieuses",
    "titleHtml": "Soldats et religieuses du patronyme",
    "period": "1701–1914 · Branches parallèles & homonymes",
    "badges": [
      {
        "status": "acte",
        "label": "Actes / Mémoire des Hommes"
      },
      {
        "status": "presse",
        "label": "Société de Borda"
      }
    ],
    "defaultOpen": false,
    "blocks": [
      {
        "type": "p",
        "html": "Quatre parcours militaires ou religieux portant les variantes du patronyme ont été documentés au fil des dépouillements, tous issus de branches parallèles ou homonymes distinctes de la lignée directe :"
      },
      {
        "type": "ul",
        "items": [
          "<b>Jeanne (1701) et Marie Dessarps (1714)</b> : religieuses, filles du notaire de <b>Bastennes</b> (<i>Bulletin de la Société de Borda</i>, 1903, p. 236–237).",
          "<b>Arnaud Dessarps-Deyre</b> : originaire de <b>Saint-Girons-en-Béarn</b>, soldat décédé au <b>Mexique</b>, acte de décès transcrit en <b>1864</b> (tables décennales AD64).",
          "<b>François Léon Ernest Desarps</b> : né à <b>Tilh le 9 octobre 1889</b> (fils de <i>Jean Desarps</i> et <i>Jeanne Payet / Fayet</i>, classe 1909, bureau de Bayonne, mat. 213, mat. corps <code>04907</code>), soldat de 2<sup>e</sup> classe au <b>34<sup>e</sup> Régiment d'Infanterie</b>, tué à l'ennemi le <b>15 septembre 1914</b> au <b>Moulin de Vauclerc</b> à <b>Craonne / Oulches (Aisne)</b> lors de la première bataille de l'Aisne (transcription lue dans <code>4 E 316/23</code>, vue 35, acte n° 26).",
          "<b>Antoine Louis Dussarps</b> : né à <b>Pomarez en 1885</b>, Mort pour la France en <b>1914</b> à <b>Oulches-la-Vallée-Foulon (Aisne)</b>, dans le même secteur du Chemin des Dames."
        ]
      }
    ],
    "links": [
      {
        "label": "Monument aux morts de Tilh — Généalogie du Bas Adour",
        "href": "https://genealogie-basadour.fr/index.php?Itemid=144&catid=10&id=192%3Atilh&option=com_content&view=article",
        "external": true
      },
      {
        "label": "Morts pour la France de Tilh — GeneBase",
        "href": "https://genebase.fr/communes/40316-tilh/morts-pour-la-france",
        "external": true
      }
    ]
  }
]

export const OPEN_QUESTIONS: ReadonlyArray<OpenQuestion> = [
  {
    "title": "Trancher les deux pistes de Baigts-de-Béarn (Victor × Rey)",
    "badgeStatus": "hypothese",
    "badgeLabel": "AD40 / AD64",
    "bodyHtml": "La naissance de Jeanne Victor est désormais prouvée sur acte original le 12 janvier 1823 à Maslacq (<code>5Mi367/1</code>, vue 1402), avec deux sœurs cadettes (Catherine en 1827, Marie en 1832) et une mère nommée « Marie de Rey de Baigts ». À Baigts-de-Béarn (AD64), deux pistes documentées coexistent : <b>Piste A</b> (mariage du 29 novembre 1819, <code>5Mi87/1</code> vue 1455 : <i>Pierre</i>, enfant trouvé d'Orthez × <i>Marie Lavigne dite Durey</i>) et <b>Piste B</b> (décès de <i>Victor Meilhet</i> en 1845 et de sa veuve <i>Marie Rey</i> en 1857, <code>5Mi87/2</code> vues 265 et 328). Les mariages de Jeanne Victor (× Jean Dussarps, avant juillet 1853) et de sa sœur Catherine Victor (× Jacques Beyrière, avant 1900) à Tilh (<code>4 E 316/10</code> et <code>4 E 316/9</code>, non en ligne aux AD40) trancheraient entre ces deux pistes."
  },
  {
    "title": "Branche Gaïts × Dubroca (Chalosse) et mariage de 1950",
    "badgeStatus": "inconnu",
    "badgeLabel": "AD40 / Mairie",
    "bodyHtml": "Les actes locaux de Tilh (mariage <b>Alexis Gaïts × Jeanne Dubroca</b> le 18 février 1897, <code>4 E 316/19</code> vues 81–82 ; naissance de Jeanne Gaïts le 27 septembre 1905, <code>4 E 316/17</code> vue 144 ; décès de Jeanne Siberchicot le 4 février 1910, <code>4 E 316/23</code> vue 2) écartent la piste homonyme de Baigts-de-Béarn et ancrent les quatre lignes en Chalosse. Restent à relever aux AD40 : la naissance (~1847–1848) et le mariage (~1871–1874) de <b>Pierre Dubroca</b> à Tilh (<code>4 E 316</code>), les registres non indexés de <b>Mouscardès</b> et d'<b>Estibeaux</b> (G7–G8 Gaïts × Destizons), les recensements et décès à <b>Arsague</b> après 1925, le contrat du 10 février 1925 (Me Gascouin, Orthez) et surtout l'<b>acte de mariage du 1<sup>er</sup> mai 1950</b> entre Georges Dussarps et <b>Yvonne Bernadicou</b> (mairie de Saint-Girons-en-Béarn, librement communicable depuis mai 2025), indispensable pour trancher la filiation exacte d'Yvonne (candidat Jean-Baptiste Bernadicou × Marie-Louise Gambade à Maslacq face au second nouveau-né Fernand Bernadicou, né à Maslacq 49 jours plus tard)."
  },
  {
    "title": "Avant 1752 à Ossages et lien avec Arracq",
    "badgeStatus": "hypothese",
    "badgeLabel": "Non tranché",
    "bodyHtml": "Deux actes paroissiaux d'Ossages (AD40, <code>1 MiEC 214</code>) trancheraient la 10<sup>e</sup> génération : le mariage du 12 février 1752 (<i>Bernard Dessarps × Françoise Guichemerre</i>, non filiatif dans l'index) et la sépulture du 4 décembre 1725 (<i>Bernard Desarps</i>, seize jours après le baptême du fils de Pierre de Sarps × Jeanne Labaste). En parallèle, le contrat de mariage parisien <code>AN MC/LXV/172</code> (22 novembre 1710) reste à consulter pour la branche d'Arracq."
  }
]

export interface SocialStratum {
  readonly rank: number
  readonly labelHtml: string
  readonly detailHtml: string
  readonly highlight?: boolean
}

export interface SocialTermEntry {
  readonly termHtml: string
  readonly coteHtml: string
  readonly detailHtml: string
}

export interface SocialStepEntry {
  readonly headingHtml: string
  readonly badgeStatus: BadgeStatus
  readonly badgeLabel: string
  readonly detailHtml: string
}

export interface SocialAnalysisData {
  readonly strataIntroHtml: string
  readonly strata: ReadonlyArray<SocialStratum>
  readonly strataSourcesHtml: string
  readonly termsIntroHtml: string
  readonly terms: ReadonlyArray<SocialTermEntry>
  readonly trajectoryIntroHtml: string
  readonly trajectory: ReadonlyArray<SocialStepEntry>
}

export const SOCIAL_ANALYSIS: SocialAnalysisData = {
  strataIntroHtml:
    "Dans les pays de l'Adour (Chalosse et Béarn, XVIII<sup>e</sup>–début XX<sup>e</sup> siècle), le métayage ne se confond ni avec le salariat journalier ni avec l'artisanat rural : il constitue la strate centrale du village gascon.",
  strata: [
    {
      rank: 1,
      labelHtml: "<b>Propriétaires rentiers / maîtres</b> (<i>lou mèstre</i>)",
      detailHtml:
        "Nobles, robins ou bourgeois possédant plusieurs métairies (par exemple la branche <i>Desarps d'Arracq</i> à Tilh, 1720–1803)."
    },
    {
      rank: 2,
      labelHtml: "<b>Propriétaires-cultivateurs / maîtres de maison</b> (<i>ostau</i>)",
      detailHtml:
        "Exploitants propriétaires de leur maison et de leurs terres, inscrits dans la continuité d'un <i>ostau</i>."
    },
    {
      rank: 3,
      highlight: true,
      labelHtml: "<b>Métayers / <i>colons partiaires</i></b>",
      detailHtml:
        "Groupe social majoritaire dans les Landes — encore <b>80 % de la surface agricole utile</b> du département en 1921, et <b>74 % en 1945</b>. Chefs d'exploitation sans terre, logés avec leur famille dans une métairie entière et disposant d'un attelage de bœufs en polyculture, mais tenus par un bail de partage des récoltes (moitié ou cinquièmes) et révocables en fin de bail — d'où la mobilité de métairie en métairie (<i>Petit Lahitte</i> → <i>Tolou</i> → <i>Tilh</i>)."
    },
    {
      rank: 4,
      labelHtml: "<b>Artisans ruraux</b>",
      detailHtml:
        "Forgerons, sabotiers, charpentiers, meuniers, boulangers (par exemple la branche <i>Dussarps</i> de Rivière-Saas-et-Gourby aux XIX<sup>e</sup>–XX<sup>e</sup> siècles)."
    },
    {
      rank: 5,
      labelHtml: "<b>Journaliers et domestiques</b>",
      detailHtml:
        "Salariés agricoles sans bail ni attelage, couche la plus précaire de la société villageoise."
    }
  ],
  strataSourcesHtml:
    "<b>Sources :</b> <b>Hélène Bahus-Lescourret</b>, <a href=\"https://www.persee.fr/doc/anami_0003-4398_1999_num_111_225_2612\" target=\"_blank\" rel=\"noopener\">« La révolte des métayers du Bas-Adour dans les années vingt »</a>, <i>Annales du Midi</i>, n° 225, 1999, p. 47–63 (Persée — 80 % de la SAU landaise en métayage en 1921, 74 % en 1945) ; <b>Anne Zink</b>, <i>L'héritier de la maison</i> (EHESS, 1993 — <a href=\"https://www.persee.fr/doc/anami_0003-4398_1994_num_106_205_2402_t1_0103_0000_4\" target=\"_blank\" rel=\"noopener\">compte rendu <i>Annales du Midi</i>, 1994, Persée</a>) et <i>Clochers et troupeaux</i> (1997) ; <b>Fabien Conord</b>, <i>La terre des autres. Le métayage en France depuis 1889</i> (2018 — <a href=\"https://www.persee.fr/doc/anami_0003-4398_2019_num_131_305_8990_t13_0230_0000_2\" target=\"_blank\" rel=\"noopener\">compte rendu <i>Annales du Midi</i>, 2019, Persée</a>) ; <a href=\"https://www.museedelachalosse.fr/\" target=\"_blank\" rel=\"noopener\"><b>Musée de la Chalosse</b></a> (domaine de Carcher, Montfort-en-Chalosse).",
  termsIntroHtml:
    "Les qualificatifs professionnels relevés dans les registres d'Ossages et de Tilh doivent être lus selon les usages administratifs chalossais et non d'après leur sens dans d'autres régions.",
  terms: [
    {
      termHtml: "<code>Colon</code>",
      coteHtml: "Ossages 1819 · <code>AD40 6 M 105</code>",
      detailHtml:
        "Terme administratif exact du métayer (<i>colon partiaire</i>), appliqué à <i>Jean Pierre Desarps</i> au <i>Petit Lahitte</i> et à <i>Jean Desarps</i> au <i>Tolou</i>."
    },
    {
      termHtml: "<code>Laboureur</code> / <code>cultivateur</code>",
      coteHtml: "Tilh 1858–1925 · <code>4 E 316/17, /19, /20, /24</code>",
      detailHtml:
        "Terme générique chalossais désignant tout exploitant travaillant la terre avec un attelage (métayer comme petit propriétaire), contrairement au gros fermier de grande culture de Beauce."
    },
    {
      termHtml: "<code>Cultivateur — Patron</code>",
      coteHtml: "Tilh 1921 · <code>6 M 176</code>, p. 34, ménage n° 31",
      detailHtml:
        "Indique pour <i>Jean Dussarps</i> (né en 1858) le statut de chef d'exploitation non salarié ; seule la matrice cadastrale de Tilh permettrait de trancher entre propriété et métayage à <i>Grand-Gaüzé</i>."
    }
  ],
  trajectoryIntroHtml:
    "D'une branche à l'autre, les actes lus révèlent une gradation nette entre aisance paysanne d'<i>ostau</i>, métayage doté, salariat journalier et sortie de la terre au XX<sup>e</sup> siècle.",
  trajectory: [
    {
      headingHtml: "Bonnut, maison <i>Arnauton</i> (<code>Sousleys</code>, 1690–1824)",
      badgeStatus: "acte",
      badgeLabel: "AD64 5Mi135/1",
      detailHtml:
        "Quatre générations continues sur le même <i>ostau</i> béarnais et signatures autographes dès <b>1752</b> (<i>de Sousleis</i>) et <b>1777</b> (<i>B Sousleys</i>), marqueurs d'une petite aisance paysanne établie."
    },
    {
      headingHtml: "Ossages → Tilh (<code>Dussarps</code>, <code>Gaïts</code>, <code>Dubroca</code>)",
      badgeStatus: "acte",
      badgeLabel: "AD40 4 E 316",
      detailHtml:
        "Chefs de métairie (<i>colons</i> en 1819), puis signatures masculines fin XIX<sup>e</sup>–début XX<sup>e</sup> siècle et <b>trois contrats de mariage notariés</b> — <b>1897</b> (Me Paul Borie à Dax, <code>4 E 316/19</code> <code>f081–82</code>), <b>1920</b> (Me Gaston Lolom à Amou, <code>4 E 316/24</code> <code>f103–104</code>) et <b>1925</b> (Me Gascouin à Orthez, <code>4 E 316/24</code> <code>f153–154</code>) — signe d'un petit patrimoine mobilier et dotal à encadrer."
    },
    {
      headingHtml: "Maslacq (<code>Victor</code>, 1823)",
      badgeStatus: "acte",
      badgeLabel: "AD64 5Mi367/1",
      detailHtml:
        "Père inscrit <b>journalier</b> et <b>illettré</b> à la naissance de Jeanne Victor (<code>AD64 5Mi367/1</code>, v. 1402) — et, si la Piste A de Baigts-de-Béarn se confirme, <i>enfant trouvé à l'hospice d'Orthez</i> (<code>5Mi87/1</code>, v. 1455). L'alliance <i>Jean Dussarps × Jeanne Victor</i> relie deux échelons voisins du monde rural sans terre."
    },
    {
      headingHtml: "XX<sup>e</sup> siècle (<code>Georges Dussarps</code>, 1926–2014)",
      badgeStatus: "officiel",
      badgeLabel: "1926–2014",
      detailHtml:
        "Sortie de la terre par la carrière militaire (15 ans, <i>maréchal des logis-major</i>, Médaille militaire en 1960, <a href=\"https://www.unabcc.org/app/download/19762011/BULLETIN+n%C2%B0+9.pdf\" target=\"_blank\" rel=\"noopener\"><i>Bulletin n° 9</i> du 6<sup>e</sup> RCA</a>), puis salariat industriel au <b>complexe de Lacq</b>, syndicalisme, trois mandats municipaux à Saint-Girons-en-Béarn et ordre national du Mérite en 2013 (<a href=\"https://www.sudouest.fr/pyrenees-atlantiques/sauveterre-de-bearn/le-deces-du-truculent-georges-dussarps-8505762.php\" target=\"_blank\" rel=\"noopener\"><i>Sud-Ouest</i>, 14/07/2014</a> ; <a href=\"https://archives.legiondhonneur.fr/rechercher/liste-unique-des-decores-publique?detail=710295\" target=\"_blank\" rel=\"noopener\">Grande Chancellerie, fiche <code>710295</code></a>)."
    }
  ]
}

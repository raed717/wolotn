import type { Localized } from "@/i18n/config";
import { media, type Media } from "./media";
import type { ServiceId } from "./services";

/** One line of the key-figures ledger. `value` is a number so it formats per language. */
export type Figure = {
  value: number;
  unit?: Localized;
  label: Localized;
  plus?: boolean;
};

export type FigureGroup = {
  id: string;
  service: ServiceId | null;
  title: Localized;
  figures: Figure[];
};

export const figureGroups: FigureGroup[] = [
  {
    id: "cartography",
    service: "cartography",
    title: { fr: "Cartographie", en: "Cartography", it: "Cartografia" },
    figures: [
      { value: 500000, plus: true, unit: { fr: "ha", en: "ha", it: "ha" }, label: { fr: "cartographiés", en: "mapped", it: "cartografati" } },
      { value: 300000, plus: true, unit: { fr: "ha", en: "ha", it: "ha" }, label: { fr: "en restitution stéréoscopique", en: "of stereoscopic restitution", it: "di restituzione stereoscopica" } },
      { value: 300, unit: { fr: "km²", en: "km²", it: "km²" }, label: { fr: "de données LiDAR classifiées", en: "of LiDAR data classified", it: "di dati LiDAR classificati" } },
      { value: 18000, plus: true, unit: { fr: "km", en: "km", it: "km" }, label: { fr: "de réseaux LAS digitalisés", en: "of LAS networks digitized", it: "di reti LAS digitalizzate" } },
      { value: 300000, plus: true, label: { fr: "bâtiments digitalisés", en: "buildings digitized", it: "edifici digitalizzati" } },
      { value: 100000, plus: true, label: { fr: "poteaux relevés", en: "poles surveyed", it: "pali rilevati" } },
      { value: 50000, plus: true, label: { fr: "bâtiments vérifiés", en: "buildings verified", it: "edifici verificati" } },
      { value: 18000, plus: true, unit: { fr: "ha", en: "ha", it: "ha" }, label: { fr: "contrôlés", en: "checked", it: "verificati" } },
      { value: 10000, plus: true, unit: { fr: "km", en: "km", it: "km" }, label: { fr: "de réseau routier", en: "of road network", it: "di rete stradale" } },
      { value: 50, plus: true, unit: { fr: "ha", en: "ha", it: "ha" }, label: { fr: "de zones PPG", en: "of PPG areas", it: "di aree PPG" } },
    ],
  },
  {
    id: "fiber",
    service: "fiber",
    title: { fr: "Fibre optique", en: "Fiber optics", it: "Fibra ottica" },
    figures: [
      { value: 200000, plus: true, unit: { fr: "km", en: "km", it: "km" }, label: { fr: "d'infrastructures aériennes et souterraines dessinées", en: "of aerial and underground infrastructure drawn", it: "di infrastrutture aeree e interrate disegnate" } },
      { value: 30, plus: true, label: { fr: "municipalités conçues et raccordées en FTTH", en: "municipalities designed and connected to FTTH", it: "comuni progettati e collegati in FTTH" } },
      { value: 40, label: { fr: "communes en contrôle qualité", en: "municipalities quality-checked", it: "comuni sottoposti a controllo qualità" } },
      { value: 100000, plus: true, label: { fr: "adresses civiques contrôlées", en: "civic addresses checked", it: "numeri civici verificati" } },
    ],
  },
  {
    id: "infrastructure",
    service: null,
    title: { fr: "Infrastructure", en: "Infrastructure", it: "Infrastrutture" },
    figures: [
      { value: 18000, plus: true, unit: { fr: "km", en: "km", it: "km" }, label: { fr: "d'infrastructures conçues et gérées", en: "of infrastructure designed and managed", it: "di infrastrutture progettate e gestite" } },
    ],
  },
  {
    id: "bim",
    service: "bim",
    title: { fr: "BIM", en: "BIM", it: "BIM" },
    figures: [
      { value: 2500, plus: true, label: { fr: "maquettes télécom au LOD 500", en: "telecom models at LOD 500", it: "modelli telecom in LOD 500" } },
      { value: 61000, unit: { fr: "m²", en: "m²", it: "m²" }, label: { fr: "de bâtiments modélisés", en: "of buildings modeled", it: "di edifici modellati" } },
    ],
  },
  {
    id: "photogrammetry",
    service: "photogrammetry",
    title: { fr: "Photogrammétrie", en: "Photogrammetry", it: "Fotogrammetria" },
    figures: [
      { value: 30, label: { fr: "municipalités en Grèce", en: "municipalities in Greece", it: "comuni in Grecia" } },
      { value: 500, unit: { fr: "km", en: "km", it: "km" }, label: { fr: "cartographiés par drone", en: "mapped by drone", it: "rilevati con drone" } },
    ],
  },
];

/**
 * Headline figures for the home page, a curated subset of the ledger above.
 * `motif` picks the line drawing in the tile; `size` picks its place in the grid.
 * `note` puts the number in everyday terms and must stay arithmetically true.
 */
export type Highlight = Figure & {
  id: string;
  service: ServiceId;
  motif: "fiber" | "contours" | "stereo" | "wireframe" | "footprints" | "floorplan" | "points";
  size: "feature" | "side" | "small";
  note?: Localized;
};

export const highlights: Highlight[] = [
  {
    id: "fiber-km",
    service: "fiber",
    motif: "fiber",
    size: "feature",
    value: 200000,
    plus: true,
    unit: { fr: "km", en: "km", it: "km" },
    label: { fr: "d'infrastructures fibre aériennes et souterraines dessinées", en: "of aerial and underground fiber infrastructure drawn", it: "di infrastrutture in fibra aeree e interrate disegnate" },
    // 200 000 km / 40 075 km (equator) = 4.99
    note: { fr: "Près de 5 fois le tour de la Terre", en: "Nearly 5 times around the Earth", it: "Quasi 5 volte il giro della Terra" },
  },
  {
    id: "mapped-ha",
    service: "cartography",
    motif: "contours",
    size: "side",
    value: 500000,
    plus: true,
    unit: { fr: "ha", en: "ha", it: "ha" },
    label: { fr: "cartographiés", en: "mapped", it: "cartografati" },
    // 5 000 km² / 2 586 km² (Luxembourg) = 1.93
    note: { fr: "Près de deux fois le Luxembourg", en: "Nearly twice the size of Luxembourg", it: "Quasi il doppio della superficie del Lussemburgo" },
  },
  {
    id: "stereo-ha",
    service: "cartography",
    motif: "stereo",
    size: "side",
    value: 300000,
    plus: true,
    unit: { fr: "ha", en: "ha", it: "ha" },
    label: { fr: "en restitution stéréoscopique 3D", en: "of stereoscopic 3D restitution", it: "di restituzione 3D stereoscopica" },
  },
  {
    id: "telecom-models",
    service: "bim",
    motif: "wireframe",
    size: "small",
    value: 2500,
    plus: true,
    label: { fr: "maquettes télécom au LOD 500", en: "telecom models at LOD 500", it: "modelli telecom in LOD 500" },
    note: { fr: "En un an", en: "In one year", it: "In un anno" },
  },
  {
    id: "buildings",
    service: "cartography",
    motif: "footprints",
    size: "small",
    value: 300000,
    plus: true,
    label: { fr: "bâtiments digitalisés", en: "buildings digitized", it: "edifici digitalizzati" },
  },
  {
    id: "bim-m2",
    service: "bim",
    motif: "floorplan",
    size: "small",
    value: 61000,
    unit: { fr: "m²", en: "m²", it: "m²" },
    label: { fr: "de bâtiments modélisés en BIM", en: "of buildings modeled in BIM", it: "di edifici modellati in BIM" },
  },
  {
    id: "greek-municipalities",
    service: "photogrammetry",
    motif: "points",
    size: "small",
    value: 30,
    label: { fr: "municipalités grecques en photogrammétrie", en: "Greek municipalities in photogrammetry", it: "comuni greci in fotogrammetria" },
  },
];

export const vision = {
  intro: {
    fr: "Nous voulons être le partenaire technique qui transforme le terrain en données fiables, de Tunis vers l'Europe. Trois principes guident notre travail.",
    en: "We want to be the technical partner that turns field reality into reliable data, from Tunis to Europe. Three principles guide our work.",
    it: "Vogliamo essere il partner tecnico che trasforma la realtà del territorio in dati affidabili, da Tunisi all'Europa. Tre principi guidano il nostro lavoro.",
  } satisfies Localized,
  pillars: [
    {
      title: { fr: "Précision technique", en: "Technical precision", it: "Precisione tecnica" },
      body: {
        fr: "Des livrables justes du premier coup en BIM, cartographie, fibre et développement web, contrôlés avant d'être livrés.",
        en: "Deliverables that are right the first time in BIM, mapping, fiber and web development, checked before they ship.",
        it: "Consegne corrette al primo invio in BIM, cartografia, fibra e sviluppo web, verificate prima della consegna.",
      },
    },
    {
      title: { fr: "Impact durable", en: "Lasting impact", it: "Impatto duraturo" },
      body: {
        fr: "Des projets qui comptent : réseaux connectés, villes mieux documentées, patrimoine préservé et outils qui simplifient le travail.",
        en: "Projects that matter: connected networks, better documented cities, preserved heritage and tools that simplify work.",
        it: "Progetti che contano: reti connesse, città meglio documentate, patrimonio preservato e strumenti che semplificano il lavoro.",
      },
    },
    {
      title: { fr: "Collaboration", en: "Collaboration", it: "Collaborazione" },
      body: {
        fr: "Des partenariats de long terme, construits en écoutant les contraintes de nos clients et en adaptant nos méthodes.",
        en: "Long-term partnerships, built by listening to our clients' constraints and adapting our methods.",
        it: "Partnership di lungo periodo, costruite ascoltando i vincoli dei nostri clienti e adattando i nostri metodi.",
      },
    },
  ] satisfies { title: Localized; body: Localized }[],
};

export type Person = {
  name: string;
  role: Localized;
  /** Path under /public. Leave undefined to show a placeholder portrait. */
  photo?: string;
};

export const leadership: Person[] = [
  { name: "Hergli Mohamed Ali", role: { fr: "Directeur général", en: "Chief Executive Officer", it: "Amministratore delegato" } },
  { name: "Lazhar Houssem Eddine", role: { fr: "Directeur financier", en: "Chief Financial Officer", it: "Direttore finanziario" } },
  { name: "Ben Hamed Ishrak", role: { fr: "Ressources humaines", en: "Human Resources", it: "Risorse umane" } },
];

export type Organization = { name: Localized; logo: Media; kind: "municipality" | "partner" };

export const organizations: Organization[] = [
  { kind: "municipality", name: { fr: "Commune de Lamta", en: "Municipality of Lamta", it: "Comune di Lamta" }, logo: media("/images/clients/lamta.png", { fr: "Logo de la commune de Lamta", en: "Municipality of Lamta logo", it: "Logo del Comune di Lamta" }) },
  { kind: "municipality", name: { fr: "Commune de Raccada", en: "Municipality of Raccada", it: "Comune di Raccada" }, logo: media("/images/clients/raccada.png", { fr: "Logo de la commune de Raccada", en: "Municipality of Raccada logo", it: "Logo del Comune di Raccada" }) },
  { kind: "municipality", name: { fr: "Commune de Batten Ghazel", en: "Municipality of Batten Ghazel", it: "Comune di Batten Ghazel" }, logo: media("/images/clients/batten-ghazel.png", { fr: "Logo de la commune de Batten Ghazel", en: "Municipality of Batten Ghazel logo", it: "Logo del Comune di Batten Ghazel" }) },
  { kind: "partner", name: { fr: "Geotop", en: "Geotop", it: "Geotop" }, logo: media("/images/clients/geotop.png", { fr: "Logo Geotop", en: "Geotop logo", it: "Logo Geotop" }) },
  { kind: "partner", name: { fr: "CNCT", en: "CNCT", it: "CNCT" }, logo: media("/images/clients/cnct.png", { fr: "Logo CNCT", en: "CNCT logo", it: "Logo CNCT" }) },
];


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
    title: { fr: "Cartographie", en: "Cartography" },
    figures: [
      { value: 18000, plus: true, unit: { fr: "km", en: "km" }, label: { fr: "de réseaux LAS digitalisés", en: "of LAS networks digitized" } },
      { value: 300000, plus: true, label: { fr: "bâtiments digitalisés", en: "buildings digitized" } },
      { value: 100000, plus: true, label: { fr: "poteaux relevés", en: "poles surveyed" } },
      { value: 50000, plus: true, label: { fr: "bâtiments vérifiés", en: "buildings verified" } },
      { value: 18000, plus: true, unit: { fr: "ha", en: "ha" }, label: { fr: "contrôlés", en: "checked" } },
      { value: 10000, plus: true, unit: { fr: "km", en: "km" }, label: { fr: "de réseau routier", en: "of road network" } },
      { value: 50, plus: true, unit: { fr: "ha", en: "ha" }, label: { fr: "de zones PPG", en: "of PPG areas" } },
    ],
  },
  {
    id: "fiber",
    service: "fiber",
    title: { fr: "Fibre optique", en: "Fiber optics" },
    figures: [
      { value: 200000, plus: true, unit: { fr: "km", en: "km" }, label: { fr: "d'infrastructures aériennes et souterraines dessinées", en: "of aerial and underground infrastructure drawn" } },
      { value: 30, plus: true, label: { fr: "municipalités conçues et raccordées en FTTH", en: "municipalities designed and connected to FTTH" } },
      { value: 40, label: { fr: "communes en contrôle qualité", en: "municipalities quality-checked" } },
      { value: 100000, plus: true, label: { fr: "adresses civiques contrôlées", en: "civic addresses checked" } },
    ],
  },
  {
    id: "infrastructure",
    service: null,
    title: { fr: "Infrastructure", en: "Infrastructure" },
    figures: [
      { value: 18000, plus: true, unit: { fr: "km", en: "km" }, label: { fr: "d'infrastructures conçues et gérées", en: "of infrastructure designed and managed" } },
    ],
  },
  {
    id: "bim",
    service: "bim",
    title: { fr: "BIM", en: "BIM" },
    figures: [
      { value: 2500, plus: true, label: { fr: "maquettes télécom au LOD 500", en: "telecom models at LOD 500" } },
      { value: 61000, unit: { fr: "m²", en: "m²" }, label: { fr: "de bâtiments modélisés", en: "of buildings modeled" } },
    ],
  },
];

export const vision = {
  intro: {
    fr: "Nous voulons être le partenaire technique qui transforme le terrain en données fiables, de Tunis vers l'Europe. Trois principes guident notre travail.",
    en: "We want to be the technical partner that turns field reality into reliable data, from Tunis to Europe. Three principles guide our work.",
  } satisfies Localized,
  pillars: [
    {
      title: { fr: "Précision technique", en: "Technical precision" },
      body: {
        fr: "Des livrables justes du premier coup en BIM, cartographie, fibre et développement web, contrôlés avant d'être livrés.",
        en: "Deliverables that are right the first time in BIM, mapping, fiber and web development, checked before they ship.",
      },
    },
    {
      title: { fr: "Impact durable", en: "Lasting impact" },
      body: {
        fr: "Des projets qui comptent : réseaux connectés, villes mieux documentées, patrimoine préservé et outils qui simplifient le travail.",
        en: "Projects that matter: connected networks, better documented cities, preserved heritage and tools that simplify work.",
      },
    },
    {
      title: { fr: "Collaboration", en: "Collaboration" },
      body: {
        fr: "Des partenariats de long terme, construits en écoutant les contraintes de nos clients et en adaptant nos méthodes.",
        en: "Long-term partnerships, built by listening to our clients' constraints and adapting our methods.",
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
  { name: "Hergli Mohamed Ali", role: { fr: "Directeur général", en: "Chief Executive Officer" } },
  { name: "Lazhar Houssem Eddine", role: { fr: "Directeur financier", en: "Chief Financial Officer" } },
  { name: "Ben Hamed Ishrak", role: { fr: "Ressources humaines", en: "Human Resources" } },
];

export type Organization = { name: Localized; logo: Media; kind: "municipality" | "partner" };

export const organizations: Organization[] = [
  { kind: "municipality", name: { fr: "Commune de Lamta", en: "Municipality of Lamta" }, logo: media("/images/clients/lamta.png", { fr: "Logo de la commune de Lamta", en: "Municipality of Lamta logo" }) },
  { kind: "municipality", name: { fr: "Commune de Raccada", en: "Municipality of Raccada" }, logo: media("/images/clients/raccada.png", { fr: "Logo de la commune de Raccada", en: "Municipality of Raccada logo" }) },
  { kind: "municipality", name: { fr: "Commune de Batten Ghazel", en: "Municipality of Batten Ghazel" }, logo: media("/images/clients/batten-ghazel.png", { fr: "Logo de la commune de Batten Ghazel", en: "Municipality of Batten Ghazel logo" }) },
  { kind: "partner", name: { fr: "Geotop", en: "Geotop" }, logo: media("/images/clients/geotop.png", { fr: "Logo Geotop", en: "Geotop logo" }) },
  { kind: "partner", name: { fr: "CNCT", en: "CNCT" }, logo: media("/images/clients/cnct.png", { fr: "Logo CNCT", en: "CNCT logo" }) },
];


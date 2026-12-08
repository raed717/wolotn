import type { Localized } from "@/i18n/config";

export type CountryCode = "TN" | "IT" | "GR" | "CH" | "LY";

export type Country = {
  code: CountryCode;
  name: Localized;
  /** Point plotted on the home map: the capital, or Tunis for the head office. */
  place: { name: Localized; lat: number; lon: number };
  /** Text matched against a project's English location to count its projects. */
  match?: string;
  note: Localized;
};

/** Countries where WOLO has delivered work. The first one is the head office. */
export const countries: Country[] = [
  {
    code: "TN",
    name: { fr: "Tunisie", en: "Tunisia", it: "Tunisia" },
    place: { name: { fr: "Tunis", en: "Tunis", it: "Tunisi" }, lat: 36.81, lon: 10.18 },
    note: { fr: "Siège à Tunis et projets pour des communes tunisiennes", en: "Head office in Tunis and projects for Tunisian municipalities", it: "Sede a Tunisi e progetti per comuni tunisini" },
  },
  {
    code: "IT",
    name: { fr: "Italie", en: "Italy", it: "Italia" },
    place: { name: { fr: "Rome", en: "Rome", it: "Roma" }, lat: 41.9, lon: 12.5 },
    match: "Italy",
    note: { fr: "Opérateurs télécom, gestionnaires de réseaux et bureaux d'études", en: "Telecom operators, network managers and engineering firms", it: "Operatori telecom, gestori di rete e studi di ingegneria" },
  },
  {
    code: "GR",
    name: { fr: "Grèce", en: "Greece", it: "Grecia" },
    place: { name: { fr: "Athènes", en: "Athens", it: "Atene" }, lat: 37.98, lon: 23.73 },
    match: "Greece",
    note: { fr: "Cartographie et photogrammétrie de municipalités", en: "Mapping and photogrammetry for municipalities", it: "Cartografia e fotogrammetria per i comuni" },
  },
  {
    code: "CH",
    name: { fr: "Suisse", en: "Switzerland", it: "Svizzera" },
    place: { name: { fr: "Berne", en: "Bern", it: "Berna" }, lat: 46.95, lon: 7.45 },
    note: { fr: "Projets livrés", en: "Projects delivered", it: "Progetti realizzati" },
  },
  {
    code: "LY",
    name: { fr: "Libye", en: "Libya", it: "Libia" },
    place: { name: { fr: "Tripoli", en: "Tripoli", it: "Tripoli" }, lat: 32.89, lon: 13.19 },
    note: { fr: "Projets livrés", en: "Projects delivered", it: "Progetti realizzati" },
  },
];

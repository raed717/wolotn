import type { Localized } from "@/i18n/config";
import type { ServiceId } from "./services";

/**
 * The order in which data moves through WOLO's disciplines on the home page,
 * with what each one receives and what it hands on.
 */
export const dataChain: { service: ServiceId; input: Localized; output: Localized }[] = [
  {
    service: "photogrammetry",
    input: { fr: "Images aériennes", en: "Aerial images", it: "Immagini aeree" },
    output: { fr: "Nuage de points", en: "Point cloud", it: "Nuvola di punti" },
  },
  {
    service: "cartography",
    input: { fr: "Nuage de points", en: "Point cloud", it: "Nuvola di punti" },
    output: { fr: "Carte SIG", en: "GIS map", it: "Mappa GIS" },
  },
  {
    service: "fiber",
    input: { fr: "Carte SIG", en: "GIS map", it: "Mappa GIS" },
    output: { fr: "Réseau fibre", en: "Fiber network", it: "Rete in fibra" },
  },
  {
    service: "bim",
    input: { fr: "Relevé et nuage de points", en: "Survey and point cloud", it: "Rilievo e nuvola di punti" },
    output: { fr: "Maquette BIM", en: "BIM model", it: "Modello BIM" },
  },
  {
    service: "software",
    input: { fr: "Toutes les couches", en: "Every layer", it: "Tutti i livelli" },
    output: { fr: "Application web", en: "Web application", it: "Applicazione web" },
  },
];

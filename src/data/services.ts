import type { Locale, Localized } from "@/i18n/config";

export type ServiceId = "fiber" | "cartography" | "bim" | "photogrammetry" | "software";

export type Service = {
  id: ServiceId;
  slug: Localized;
  /** Short name used in navigation. */
  name: Localized;
  /** Page H1, written with the search phrase people actually type. */
  headline: Localized;
  summary: Localized;
  intro: Localized;
  capabilities: Localized<string[]>;
  tools: string[];
  deliverables: Localized<string[]>;
  seo: { title: Localized; description: Localized; keywords: Localized<string[]> };
};

export const services: Service[] = [
  {
    id: "fiber",
    slug: { fr: "fibre-optique", en: "fiber-optics" },
    name: { fr: "Fibre optique", en: "Fiber optics" },
    headline: {
      fr: "Ingénierie fibre optique et conception de réseaux FTTH",
      en: "Fiber optic engineering and FTTH network design",
    },
    summary: {
      fr: "Conception FTTH, inventaire PNI, contrôle qualité 3EYE et suivi du déploiement optique.",
      en: "FTTH design, PNI inventory, 3EYE quality control and optical deployment follow-up.",
    },
    intro: {
      fr: "Nous concevons et documentons des réseaux fibre de bout en bout : du relevé de l'infrastructure existante (poteaux TIM et ENEL, chambres, fourreaux) jusqu'au dimensionnement des points de distribution et à la vérification finale avant mise en service.",
      en: "We design and document fiber networks end to end: from surveying existing infrastructure (TIM and ENEL poles, chambers, ducts) to sizing distribution points and running the final checks before commissioning.",
    },
    capabilities: {
      fr: [
        "Conception FTTH : architecture POP, PFP, PFS et points de livraison",
        "Création de l'infrastructure existante sur PNI (Physical Network Inventory)",
        "Contrôle qualité et consolidation des bases réseau avec 3EYE",
        "Parcours de câblage, dimensionnement et plans d'épissurage",
        "Vérification de conception avec Quality Manager",
      ],
      en: [
        "FTTH design: POP, PFP, PFS architecture and delivery points",
        "Existing infrastructure capture on PNI (Physical Network Inventory)",
        "Quality control and network database consolidation with 3EYE",
        "Cable routing, sizing and splicing plans",
        "Design verification with Quality Manager",
      ],
    },
    tools: ["PNI", "OpenFiber", "3EYE", "Quality Manager", "OTDR"],
    deliverables: {
      fr: ["Bases réseau consolidées", "Plans de câblage", "Rapports de conformité", "Exports SIG"],
      en: ["Consolidated network databases", "Cabling plans", "Compliance reports", "GIS exports"],
    },
    seo: {
      title: {
        fr: "Fibre optique et conception FTTH en Tunisie",
        en: "Fiber optic engineering and FTTH design in Tunisia",
      },
      description: {
        fr: "WOLO, bureau d'études à Tunis : conception de réseaux FTTH, inventaire PNI, contrôle qualité 3EYE et déploiement optique. Plus de 200 000 km d'infrastructures dessinées.",
        en: "WOLO, an engineering firm in Tunis: FTTH network design, PNI inventory, 3EYE quality control and optical deployment. Over 200,000 km of infrastructure drawn.",
      },
      keywords: {
        fr: ["fibre optique Tunisie", "conception FTTH", "bureau d'études fibre Tunis", "PNI", "3EYE", "WOLO Tunisie"],
        en: ["fiber optics Tunisia", "FTTH design", "fiber engineering Tunis", "PNI", "3EYE", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "cartography",
    slug: { fr: "cartographie-sig", en: "gis-mapping" },
    name: { fr: "Cartographie & SIG", en: "GIS & mapping" },
    headline: {
      fr: "Cartographie numérique, SIG et traitement LiDAR",
      en: "Digital mapping, GIS and LiDAR processing",
    },
    summary: {
      fr: "Classification LiDAR, digitalisation LAS et PPG, contrôle qualité géométrique et relevé d'infrastructures.",
      en: "LiDAR classification, LAS and PPG digitization, geometric quality control and infrastructure surveys.",
    },
    intro: {
      fr: "Nous transformons des nuages de points, des orthophotos et des relevés terrain en données géographiques fiables, prêtes à être intégrées dans un SIG : réseaux, bâti, voirie et mobilier urbain, commune par commune.",
      en: "We turn point clouds, orthophotos and field surveys into reliable geographic data, ready for any GIS: networks, buildings, roads and street furniture, municipality by municipality.",
    },
    capabilities: {
      fr: [
        "Classification de nuages de points LiDAR (sol, végétation, bâti, mobilier)",
        "Digitalisation des réseaux LAS, des zones PPG et du bâti",
        "Correction géométrique et contrôle qualité de shapefiles",
        "Relevé des réseaux électriques BT/MT et de l'éclairage public",
      ],
      en: [
        "LiDAR point cloud classification (ground, vegetation, buildings, street furniture)",
        "Digitization of LAS networks, PPG areas and buildings",
        "Geometric correction and quality control of shapefiles",
        "Surveys of LV/MV power networks and public lighting",
      ],
    },
    tools: ["MicroStation", "3EYE", "Shapefile"],
    deliverables: {
      fr: ["Nuages classifiés", "Couches SIG", "Shapefiles corrigés", "Inventaires d'infrastructures"],
      en: ["Classified point clouds", "GIS layers", "Corrected shapefiles", "Infrastructure inventories"],
    },
    seo: {
      title: {
        fr: "Cartographie SIG et LiDAR en Tunisie",
        en: "GIS mapping and LiDAR processing in Tunisia",
      },
      description: {
        fr: "Classification LiDAR, digitalisation et contrôle qualité SIG par WOLO à Tunis. Plus de 18 000 km de réseaux LAS et 300 000 bâtiments digitalisés.",
        en: "LiDAR classification, digitization and GIS quality control by WOLO in Tunis. Over 18,000 km of LAS networks and 300,000 buildings digitized.",
      },
      keywords: {
        fr: ["cartographie Tunisie", "SIG Tunisie", "classification LiDAR", "digitalisation", "WOLO Tunisie"],
        en: ["GIS Tunisia", "mapping Tunisia", "LiDAR classification", "digitization", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "bim",
    slug: { fr: "modelisation-bim", en: "bim-modeling" },
    name: { fr: "Modélisation BIM", en: "BIM modeling" },
    headline: {
      fr: "Modélisation BIM et Scan to BIM, du LOD 300 au LOD 500",
      en: "BIM modeling and Scan to BIM, from LOD 300 to LOD 500",
    },
    summary: {
      fr: "Maquettes as-built à partir de nuages de points, coordination MEP et détection de collisions.",
      en: "As-built models from point clouds, MEP coordination and clash detection.",
    },
    intro: {
      fr: "Nous modélisons des bâtiments existants et des infrastructures à partir de relevés laser et photogrammétriques. Les maquettes servent à la réhabilitation, aux études de renforcement, à l'exécution et à la gestion du patrimoine.",
      en: "We model existing buildings and infrastructure from laser and photogrammetric surveys. The models support rehabilitation, reinforcement studies, construction and asset management.",
    },
    capabilities: {
      fr: [
        "Scan to BIM : maquettes as-built à partir de nuages de points",
        "Modélisation architecture, structure et MEP",
        "Coordination multi-discipline et rapports de collisions",
        "Maquettes d'infrastructures télécom au LOD 500",
      ],
      en: [
        "Scan to BIM: as-built models from point clouds",
        "Architecture, structure and MEP modeling",
        "Multi-discipline coordination and clash reports",
        "Telecom infrastructure models at LOD 500",
      ],
    },
    tools: ["Revit", "IFC", "Laser scan"],
    deliverables: {
      fr: ["Maquettes IFC et Revit", "Rapports de collisions", "Plans as-built", "Fiches d'exploitation"],
      en: ["IFC and Revit models", "Clash reports", "As-built drawings", "Operation sheets"],
    },
    seo: {
      title: {
        fr: "Modélisation BIM et Scan to BIM en Tunisie",
        en: "BIM modeling and Scan to BIM in Tunisia",
      },
      description: {
        fr: "WOLO réalise des maquettes BIM as-built, MEP et structure depuis Tunis : plus de 2 500 maquettes LOD 500 et 61 000 m² modélisés pour des projets en Italie.",
        en: "WOLO delivers as-built, MEP and structural BIM models from Tunis: over 2,500 LOD 500 models and 61,000 m² modeled for projects in Italy.",
      },
      keywords: {
        fr: ["BIM Tunisie", "Scan to BIM", "modélisation Revit", "maquette as-built", "WOLO Tunisie"],
        en: ["BIM Tunisia", "Scan to BIM", "Revit modeling", "as-built model", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "photogrammetry",
    slug: { fr: "photogrammetrie", en: "photogrammetry" },
    name: { fr: "Photogrammétrie", en: "Photogrammetry" },
    headline: {
      fr: "Photogrammétrie : nuages de points, MNS, MNT et orthomosaïques",
      en: "Photogrammetry: point clouds, DSM, DTM and orthomosaics",
    },
    summary: {
      fr: "Nuages de points denses, modèles 3D texturés, MNS, MNT et orthomosaïques géoréférencées.",
      en: "Dense point clouds, textured 3D models, DSM, DTM and georeferenced orthomosaics.",
    },
    intro: {
      fr: "À partir de prises de vues aériennes, nous produisons des modèles du territoire exploitables pour la cartographie, l'urbanisme et l'aménagement : relief, hauteurs du bâti et image haute résolution.",
      en: "From aerial imagery, we produce territory models ready for mapping, urban planning and land development: terrain, building heights and high-resolution imagery.",
    },
    capabilities: {
      fr: [
        "Nuages de points denses à partir d'images aériennes",
        "Maillages 3D texturés de centres urbains",
        "Modèles numériques de surface (MNS) et de terrain (MNT)",
        "Orthomosaïques géoréférencées haute résolution",
      ],
      en: [
        "Dense point clouds from aerial imagery",
        "Textured 3D meshes of urban centers",
        "Digital surface (DSM) and terrain (DTM) models",
        "High-resolution georeferenced orthomosaics",
      ],
    },
    tools: ["DSM", "DTM", "Orthomosaic"],
    deliverables: {
      fr: ["Nuages de points", "Modèles 3D texturés", "MNS / MNT", "Orthomosaïques"],
      en: ["Point clouds", "Textured 3D models", "DSM / DTM", "Orthomosaics"],
    },
    seo: {
      title: {
        fr: "Photogrammétrie, MNT et orthophotos en Tunisie",
        en: "Photogrammetry, DTM and orthophotos in Tunisia",
      },
      description: {
        fr: "Photogrammétrie aérienne par WOLO : nuages de points, modèles 3D texturés, MNS, MNT et orthomosaïques géoréférencées pour la cartographie et l'aménagement.",
        en: "Aerial photogrammetry by WOLO: point clouds, textured 3D models, DSM, DTM and georeferenced orthomosaics for mapping and planning.",
      },
      keywords: {
        fr: ["photogrammétrie Tunisie", "orthophoto", "MNT", "modèle 3D", "WOLO Tunisie"],
        en: ["photogrammetry Tunisia", "orthophoto", "DTM", "3D model", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "software",
    slug: { fr: "developpement-logiciel", en: "software-development" },
    name: { fr: "Développement logiciel", en: "Software development" },
    headline: {
      fr: "Développement d'applications web et SIG sur mesure",
      en: "Custom web and GIS application development",
    },
    summary: {
      fr: "Applications web SIG et outils de gestion des équipes terrain, conçus à partir de nos propres besoins de production.",
      en: "GIS web apps and field team management tools, built from our own production needs.",
    },
    intro: {
      fr: "Nos outils sont nés sur nos propres chantiers : suivre des dizaines de techniciens, visualiser des projets cartographiques volumineux, échanger des shapefiles. Nous développons aujourd'hui ces applications pour nos clients.",
      en: "Our tools were born on our own projects: tracking dozens of technicians, displaying large mapping projects, exchanging shapefiles. We now build these applications for our clients.",
    },
    capabilities: {
      fr: [
        "Applications web SIG : visualisation, édition de formes, import Shapefile",
        "Outils de gestion des tâches, tickets Kanban et traçabilité",
        "Tableaux de bord et rapports de performance",
        "Visualisation 3D de panoramas et de nuages de points",
      ],
      en: [
        "GIS web apps: visualization, shape editing, Shapefile import",
        "Task management, Kanban tickets and traceability tools",
        "Dashboards and performance reports",
        "3D panorama and point cloud viewers",
      ],
    },
    tools: ["Python", "Shapefile", "Web GIS"],
    deliverables: {
      fr: ["Applications web", "API", "Tableaux de bord", "Formation des utilisateurs"],
      en: ["Web applications", "APIs", "Dashboards", "User training"],
    },
    seo: {
      title: {
        fr: "Développement d'applications web et SIG en Tunisie",
        en: "Web and GIS application development in Tunisia",
      },
      description: {
        fr: "WOLO développe à Tunis des applications web SIG et des outils de gestion des équipes terrain : Smartown et Tango.",
        en: "WOLO builds GIS web applications and field team management tools in Tunis: Smartown and Tango.",
      },
      keywords: {
        fr: ["développement web Tunisie", "application SIG", "logiciel sur mesure Tunis", "WOLO Tunisie"],
        en: ["web development Tunisia", "GIS application", "custom software Tunis", "WOLO Tunisia"],
      },
    },
  },
];

export const getService = (id: ServiceId) => services.find((s) => s.id === id)!;

export const getServiceBySlug = (slug: string, locale: Locale) =>
  services.find((s) => s.slug[locale] === slug);

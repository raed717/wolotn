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
    slug: { fr: "fibre-optique", en: "fiber-optics", it: "fibra-ottica" },
    name: { fr: "Fibre optique", en: "Fiber optics", it: "Fibra ottica" },
    headline: {
      fr: "Ingénierie fibre optique et conception de réseaux FTTH",
      en: "Fiber optic engineering and FTTH network design",
      it: "Ingegneria della fibra ottica e progettazione di reti FTTH",
    },
    summary: {
      fr: "Conception FTTH, inventaire PNI, contrôle qualité 3EYE et suivi du déploiement optique.",
      en: "FTTH design, PNI inventory, 3EYE quality control and optical deployment follow-up.",
      it: "Progettazione FTTH, inventario PNI, controllo qualità 3EYE e monitoraggio della posa ottica.",
    },
    intro: {
      fr: "Nous concevons et documentons des réseaux fibre de bout en bout : du relevé de l'infrastructure existante (poteaux TIM et ENEL, chambres, fourreaux) jusqu'au dimensionnement des points de distribution et à la vérification finale avant mise en service.",
      en: "We design and document fiber networks end to end: from surveying existing infrastructure (TIM and ENEL poles, chambers, ducts) to sizing distribution points and running the final checks before commissioning.",
      it: "Progettiamo e documentiamo le reti in fibra dall'inizio alla fine: dal rilievo dell'infrastruttura esistente (pali TIM ed ENEL, pozzetti, tubazioni) al dimensionamento dei punti di distribuzione, fino ai controlli finali prima della messa in servizio.",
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
      it: [
        "Progettazione FTTH: architettura POP, PFP, PFS e punti di consegna",
        "Inserimento dell'infrastruttura esistente su PNI (Physical Network Inventory)",
        "Controllo qualità e consolidamento dei database di rete con 3EYE",
        "Instradamento, dimensionamento e piani di giunzione dei cavi",
        "Verifica del progetto con Quality Manager",
      ],
    },
    tools: ["PNI", "OpenFiber", "3EYE", "Quality Manager", "OTDR"],
    deliverables: {
      fr: ["Bases réseau consolidées", "Plans de câblage", "Rapports de conformité", "Exports SIG"],
      en: ["Consolidated network databases", "Cabling plans", "Compliance reports", "GIS exports"],
      it: ["Database di rete consolidati", "Piani di cablaggio", "Report di conformità", "Esportazioni GIS"],
    },
    seo: {
      title: {
        fr: "Fibre optique et conception FTTH en Tunisie",
        en: "Fiber optic engineering and FTTH design in Tunisia",
        it: "Ingegneria della fibra ottica e progettazione FTTH in Tunisia",
      },
      description: {
        fr: "WOLO, bureau d'études à Tunis : conception de réseaux FTTH, inventaire PNI, contrôle qualité 3EYE et déploiement optique. Plus de 200 000 km d'infrastructures dessinées.",
        en: "WOLO, an engineering firm in Tunis: FTTH network design, PNI inventory, 3EYE quality control and optical deployment. Over 200,000 km of infrastructure drawn.",
        it: "WOLO, studio di ingegneria a Tunisi: progettazione di reti FTTH, inventario PNI, controllo qualità 3EYE e posa ottica. Oltre 200.000 km di infrastrutture disegnate.",
      },
      keywords: {
        fr: ["fibre optique Tunisie", "conception FTTH", "bureau d'études fibre Tunis", "PNI", "3EYE", "WOLO Tunisie"],
        en: ["fiber optics Tunisia", "FTTH design", "fiber engineering Tunis", "PNI", "3EYE", "WOLO Tunisia"],
        it: ["fibra ottica Tunisia", "progettazione FTTH", "ingegneria fibra Tunisi", "PNI", "3EYE", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "cartography",
    slug: { fr: "cartographie-sig", en: "gis-mapping", it: "cartografia-gis" },
    name: { fr: "Cartographie & SIG", en: "GIS & mapping", it: "Cartografia e GIS" },
    headline: {
      fr: "Cartographie numérique, SIG et traitement LiDAR",
      en: "Digital mapping, GIS and LiDAR processing",
      it: "Cartografia digitale, GIS ed elaborazione LiDAR",
    },
    summary: {
      fr: "Classification LiDAR, digitalisation LAS et PPG, contrôle qualité géométrique et relevé d'infrastructures.",
      en: "LiDAR classification, LAS and PPG digitization, geometric quality control and infrastructure surveys.",
      it: "Classificazione LiDAR, digitalizzazione LAS e PPG, controllo qualità geometrico e rilievi di infrastrutture.",
    },
    intro: {
      fr: "Nous transformons des nuages de points, des orthophotos et des relevés terrain en données géographiques fiables, prêtes à être intégrées dans un SIG : réseaux, bâti, voirie et mobilier urbain, commune par commune.",
      en: "We turn point clouds, orthophotos and field surveys into reliable geographic data, ready for any GIS: networks, buildings, roads and street furniture, municipality by municipality.",
      it: "Trasformiamo nuvole di punti, ortofoto e rilievi sul campo in dati geografici affidabili, pronti per qualsiasi GIS: reti, edifici, strade e arredo urbano, comune per comune.",
    },
    capabilities: {
      fr: [
        "Classification de nuages de points LiDAR (sol, végétation, bâti, mobilier)",
        "Digitalisation des réseaux LAS, des zones PPG et du bâti",
        "Correction géométrique et contrôle qualité de shapefiles",
        "Relevé des réseaux électriques BT/MT et de l'éclairage public",
        "Restitution stéréoscopique 3D et bases de données géospatiales QGIS",
      ],
      en: [
        "LiDAR point cloud classification (ground, vegetation, buildings, street furniture)",
        "Digitization of LAS networks, PPG areas and buildings",
        "Geometric correction and quality control of shapefiles",
        "Surveys of LV/MV power networks and public lighting",
        "Stereoscopic 3D restitution and QGIS geospatial databases",
      ],
      it: [
        "Classificazione di nuvole di punti LiDAR (terreno, vegetazione, edifici, arredo urbano)",
        "Digitalizzazione di reti LAS, aree PPG ed edifici",
        "Correzione geometrica e controllo qualità di shapefile",
        "Rilievi di reti elettriche BT/MT e di illuminazione pubblica",
        "Restituzione stereoscopica 3D e database geospaziali QGIS",
      ],
    },
    tools: ["ArcGIS Pro", "ArcMap", "QGIS", "MicroStation", "ERDAS", "3EYE"],
    deliverables: {
      fr: ["Nuages classifiés", "Couches SIG", "Shapefiles corrigés", "Inventaires d'infrastructures"],
      en: ["Classified point clouds", "GIS layers", "Corrected shapefiles", "Infrastructure inventories"],
      it: ["Nuvole di punti classificate", "Livelli GIS", "Shapefile corretti", "Censimenti di infrastrutture"],
    },
    seo: {
      title: {
        fr: "Cartographie SIG et LiDAR en Tunisie",
        en: "GIS mapping and LiDAR processing in Tunisia",
        it: "Cartografia GIS ed elaborazione LiDAR in Tunisia",
      },
      description: {
        fr: "Classification LiDAR, digitalisation et contrôle qualité SIG par WOLO à Tunis. Plus de 18 000 km de réseaux LAS et 300 000 bâtiments digitalisés.",
        en: "LiDAR classification, digitization and GIS quality control by WOLO in Tunis. Over 18,000 km of LAS networks and 300,000 buildings digitized.",
        it: "Classificazione LiDAR, digitalizzazione e controllo qualità GIS a cura di WOLO a Tunisi. Oltre 18.000 km di reti LAS e 300.000 edifici digitalizzati.",
      },
      keywords: {
        fr: ["cartographie Tunisie", "SIG Tunisie", "classification LiDAR", "digitalisation", "WOLO Tunisie"],
        en: ["GIS Tunisia", "mapping Tunisia", "LiDAR classification", "digitization", "WOLO Tunisia"],
        it: ["GIS Tunisia", "cartografia Tunisia", "classificazione LiDAR", "digitalizzazione", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "bim",
    slug: { fr: "modelisation-bim", en: "bim-modeling", it: "modellazione-bim" },
    name: { fr: "Modélisation BIM", en: "BIM modeling", it: "Modellazione BIM" },
    headline: {
      fr: "Modélisation BIM et Scan to BIM, du LOD 300 au LOD 500",
      en: "BIM modeling and Scan to BIM, from LOD 300 to LOD 500",
      it: "Modellazione BIM e Scan to BIM, da LOD 300 a LOD 500",
    },
    summary: {
      fr: "Maquettes as-built à partir de nuages de points, coordination MEP et détection de collisions.",
      en: "As-built models from point clouds, MEP coordination and clash detection.",
      it: "Modelli as-built da nuvole di punti, coordinamento MEP e clash detection.",
    },
    intro: {
      fr: "Nous modélisons des bâtiments existants et des infrastructures à partir de relevés laser et photogrammétriques. Les maquettes servent à la réhabilitation, aux études de renforcement, à l'exécution et à la gestion du patrimoine.",
      en: "We model existing buildings and infrastructure from laser and photogrammetric surveys. The models support rehabilitation, reinforcement studies, construction and asset management.",
      it: "Modelliamo edifici e infrastrutture esistenti a partire da rilievi laser e fotogrammetrici. I modelli supportano riqualificazioni, studi di rinforzo, costruzione e gestione del patrimonio.",
    },
    capabilities: {
      fr: [
        "Scan to BIM : maquettes as-built à partir de nuages de points",
        "Modélisation architecture, structure et MEP",
        "Coordination multi-discipline et rapports de collisions",
        "Maquettes d'infrastructures télécom au LOD 500",
        "Scan to BIM d'ouvrages d'art : ponts au LOD 400 et plans DWG géoréférencés",
      ],
      en: [
        "Scan to BIM: as-built models from point clouds",
        "Architecture, structure and MEP modeling",
        "Multi-discipline coordination and clash reports",
        "Telecom infrastructure models at LOD 500",
        "Scan to BIM of bridges at LOD 400 with georeferenced DWG drawings",
      ],
      it: [
        "Scan to BIM: modelli as-built da nuvole di punti",
        "Modellazione architettonica, strutturale e MEP",
        "Coordinamento multidisciplinare e report di clash detection",
        "Modelli di infrastrutture telecom in LOD 500",
        "Scan to BIM di ponti in LOD 400 con tavole DWG georeferenziate",
      ],
    },
    tools: ["Autodesk Revit", "CloudCompare", "IFC", "DWG"],
    deliverables: {
      fr: ["Maquettes IFC et Revit", "Rapports de collisions", "Plans as-built", "Fiches d'exploitation"],
      en: ["IFC and Revit models", "Clash reports", "As-built drawings", "Operation sheets"],
      it: ["Modelli IFC e Revit", "Report di clash detection", "Tavole as-built", "Schede di gestione"],
    },
    seo: {
      title: {
        fr: "Modélisation BIM et Scan to BIM en Tunisie",
        en: "BIM modeling and Scan to BIM in Tunisia",
        it: "Modellazione BIM e Scan to BIM in Tunisia",
      },
      description: {
        fr: "WOLO réalise des maquettes BIM as-built, MEP et structure depuis Tunis : plus de 2 500 maquettes LOD 500 et 61 000 m² modélisés pour des projets en Italie.",
        en: "WOLO delivers as-built, MEP and structural BIM models from Tunis: over 2,500 LOD 500 models and 61,000 m² modeled for projects in Italy.",
        it: "WOLO realizza da Tunisi modelli BIM as-built, MEP e strutturali: oltre 2.500 modelli in LOD 500 e 61.000 m² modellati per progetti in Italia.",
      },
      keywords: {
        fr: ["BIM Tunisie", "Scan to BIM", "modélisation Revit", "maquette as-built", "WOLO Tunisie"],
        en: ["BIM Tunisia", "Scan to BIM", "Revit modeling", "as-built model", "WOLO Tunisia"],
        it: ["BIM Tunisia", "Scan to BIM", "modellazione Revit", "modello as-built", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "photogrammetry",
    slug: { fr: "photogrammetrie", en: "photogrammetry", it: "fotogrammetria" },
    name: { fr: "Photogrammétrie", en: "Photogrammetry", it: "Fotogrammetria" },
    headline: {
      fr: "Photogrammétrie : nuages de points, MNS, MNT et orthomosaïques",
      en: "Photogrammetry: point clouds, DSM, DTM and orthomosaics",
      it: "Fotogrammetria: nuvole di punti, DSM, DTM e ortomosaici",
    },
    summary: {
      fr: "Nuages de points denses, modèles 3D texturés, MNS, MNT et orthomosaïques géoréférencées.",
      en: "Dense point clouds, textured 3D models, DSM, DTM and georeferenced orthomosaics.",
      it: "Nuvole di punti dense, modelli 3D texturizzati, DSM, DTM e ortomosaici georeferenziati.",
    },
    intro: {
      fr: "À partir de prises de vues aériennes, nous produisons des modèles du territoire exploitables pour la cartographie, l'urbanisme et l'aménagement : relief, hauteurs du bâti et image haute résolution.",
      en: "From aerial imagery, we produce territory models ready for mapping, urban planning and land development: terrain, building heights and high-resolution imagery.",
      it: "A partire da immagini aeree produciamo modelli del territorio pronti per la cartografia, l'urbanistica e la pianificazione: terreno, altezze degli edifici e immagini ad alta risoluzione.",
    },
    capabilities: {
      fr: [
        "Nuages de points denses à partir d'images aériennes",
        "Maillages 3D texturés de centres urbains",
        "Modèles numériques de surface (MNS) et de terrain (MNT)",
        "Orthomosaïques géoréférencées haute résolution",
        "Chaîne complète sous Agisoft Metashape, exports OBJ, FBX, TIFF et Google Map Tiles",
      ],
      en: [
        "Dense point clouds from aerial imagery",
        "Textured 3D meshes of urban centers",
        "Digital surface (DSM) and terrain (DTM) models",
        "High-resolution georeferenced orthomosaics",
        "Full Agisoft Metashape pipeline, with OBJ, FBX, TIFF and Google Map Tiles exports",
      ],
      it: [
        "Nuvole di punti dense da immagini aeree",
        "Mesh 3D texturizzate di centri urbani",
        "Modelli digitali della superficie (DSM) e del terreno (DTM)",
        "Ortomosaici georeferenziati ad alta risoluzione",
        "Pipeline completa Agisoft Metashape, con esportazioni OBJ, FBX, TIFF e Google Map Tiles",
      ],
    },
    tools: ["Agisoft Metashape", "CloudCompare", "Smartown", "QGIS"],
    deliverables: {
      fr: ["Nuages de points", "Modèles 3D texturés", "MNS / MNT", "Orthomosaïques"],
      en: ["Point clouds", "Textured 3D models", "DSM / DTM", "Orthomosaics"],
      it: ["Nuvole di punti", "Modelli 3D texturizzati", "DSM / DTM", "Ortomosaici"],
    },
    seo: {
      title: {
        fr: "Photogrammétrie, MNT et orthophotos en Tunisie",
        en: "Photogrammetry, DTM and orthophotos in Tunisia",
        it: "Fotogrammetria, DTM e ortofoto in Tunisia",
      },
      description: {
        fr: "Photogrammétrie aérienne par WOLO : nuages de points, modèles 3D texturés, MNS, MNT et orthomosaïques géoréférencées pour la cartographie et l'aménagement.",
        en: "Aerial photogrammetry by WOLO: point clouds, textured 3D models, DSM, DTM and georeferenced orthomosaics for mapping and planning.",
        it: "Fotogrammetria aerea di WOLO: nuvole di punti, modelli 3D texturizzati, DSM, DTM e ortomosaici georeferenziati per la cartografia e la pianificazione.",
      },
      keywords: {
        fr: ["photogrammétrie Tunisie", "orthophoto", "MNT", "modèle 3D", "WOLO Tunisie"],
        en: ["photogrammetry Tunisia", "orthophoto", "DTM", "3D model", "WOLO Tunisia"],
        it: ["fotogrammetria Tunisia", "ortofoto", "DTM", "modello 3D", "WOLO Tunisia"],
      },
    },
  },
  {
    id: "software",
    slug: { fr: "developpement-logiciel", en: "software-development", it: "sviluppo-software" },
    name: { fr: "Développement logiciel", en: "Software development", it: "Sviluppo software" },
    headline: {
      fr: "Développement d'applications web et SIG sur mesure",
      en: "Custom web and GIS application development",
      it: "Sviluppo di applicazioni web e GIS su misura",
    },
    summary: {
      fr: "Applications web SIG et outils de gestion des équipes terrain, conçus à partir de nos propres besoins de production.",
      en: "GIS web apps and field team management tools, built from our own production needs.",
      it: "App web GIS e strumenti di gestione delle squadre sul campo, nati dalle nostre esigenze di produzione.",
    },
    intro: {
      fr: "Nos outils sont nés sur nos propres chantiers : suivre des dizaines de techniciens, visualiser des projets cartographiques volumineux, échanger des shapefiles. Nous développons aujourd'hui ces applications pour nos clients.",
      en: "Our tools were born on our own projects: tracking dozens of technicians, displaying large mapping projects, exchanging shapefiles. We now build these applications for our clients.",
      it: "I nostri strumenti sono nati sui nostri progetti: seguire decine di tecnici, visualizzare grandi progetti cartografici, scambiare shapefile. Oggi sviluppiamo queste applicazioni per i nostri clienti.",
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
      it: [
        "App web GIS: visualizzazione, modifica delle geometrie, importazione di shapefile",
        "Strumenti di gestione delle attività, ticket Kanban e tracciabilità",
        "Dashboard e report sulle prestazioni",
        "Visualizzatori di panorami 3D e nuvole di punti",
      ],
    },
    tools: ["Python", "Shapefile", "Web GIS"],
    deliverables: {
      fr: ["Applications web", "API", "Tableaux de bord", "Formation des utilisateurs"],
      en: ["Web applications", "APIs", "Dashboards", "User training"],
      it: ["Applicazioni web", "API", "Dashboard", "Formazione degli utenti"],
    },
    seo: {
      title: {
        fr: "Développement d'applications web et SIG en Tunisie",
        en: "Web and GIS application development in Tunisia",
        it: "Sviluppo di applicazioni web e GIS in Tunisia",
      },
      description: {
        fr: "WOLO développe à Tunis des applications web SIG et des outils de gestion des équipes terrain : Smartown et Tango.",
        en: "WOLO builds GIS web applications and field team management tools in Tunis: Smartown and Tango.",
        it: "WOLO sviluppa a Tunisi applicazioni web GIS e strumenti di gestione delle squadre sul campo: Smartown e Tango.",
      },
      keywords: {
        fr: ["développement web Tunisie", "application SIG", "logiciel sur mesure Tunis", "WOLO Tunisie"],
        en: ["web development Tunisia", "GIS application", "custom software Tunis", "WOLO Tunisia"],
        it: ["sviluppo web Tunisia", "applicazione GIS", "software su misura Tunisi", "WOLO Tunisia"],
      },
    },
  },
];

export const getService = (id: ServiceId) => services.find((s) => s.id === id)!;

export const getServiceBySlug = (slug: string, locale: Locale) =>
  services.find((s) => s.slug[locale] === slug);

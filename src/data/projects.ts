import type { Locale, Localized } from "@/i18n/config";
import { media, type Media } from "./media";
import type { ServiceId } from "./services";

export type Fact = {
  label: Localized;
  value: Localized | string;
  note?: Localized;
};

export type Section = {
  title: Localized;
  body?: Localized;
  /** "list" renders bullets, "steps" renders an ordered sequence, "checks" renders a checklist. */
  kind?: "list" | "steps" | "checks";
  items?: Localized<string[]>;
  tags?: Localized<string[]>;
  images?: Media[];
};

/** Small-multiples comparison of a few entities over metrics that use different units. */
export type Comparison = {
  title: Localized;
  description?: Localized;
  entities: { id: string; name: string }[];
  metrics: { label: Localized; unit: Localized; values: number[] }[];
};

export type Project = {
  id: string;
  service: ServiceId;
  slug: Localized;
  title: Localized;
  tagline: Localized;
  summary: Localized;
  location?: Localized;
  client?: string;
  status: "completed" | "ongoing";
  /** Key figure shown on cards, for example "21 000 m²". */
  highlight?: { value: Localized | string; label: Localized };
  facts: Fact[];
  cover: Media;
  gallery: Media[];
  sections: Section[];
  comparison?: Comparison;
  /** Modeled floor area, used to chart BIM projects side by side. */
  areaM2?: number;
  tags: string[];
  featured?: boolean;
};

const ITALY: Localized = { fr: "Italie", en: "Italy" };
const GREECE: Localized = { fr: "Grèce", en: "Greece" };
const p = (folder: string, file: string) => `/images/projects/${folder}/${file}`;

export const projects: Project[] = [
  /* ───────────────────────────── Fiber optics ───────────────────────────── */
  {
    id: "fiber-quality-check-3eye",
    service: "fiber",
    slug: { fr: "controle-qualite-fibre-3eye", en: "fiber-quality-check-3eye" },
    title: { fr: "Contrôle qualité réseau avec 3EYE", en: "Network quality check with 3EYE" },
    tagline: {
      fr: "Vérification, correction et consolidation des bases de données fibre.",
      en: "Verification, correction and consolidation of fiber network databases.",
    },
    summary: {
      fr: "Nous contrôlons les données réseau fibre (structures, tronçons, équipements) avec le logiciel 3EYE, corrigeons les incohérences et mettons à jour les bases. Le contrôle a couvert 40 communes et plus de 100 000 adresses civiques.",
      en: "We check fiber network data (structures, segments, equipment) with 3EYE software, fix inconsistencies and update the databases. The check covered 40 municipalities and over 100,000 civic addresses.",
    },
    location: ITALY,
    status: "completed",
    highlight: { value: "40", label: { fr: "communes contrôlées", en: "municipalities checked" } },
    facts: [
      { label: { fr: "Outil", en: "Tool" }, value: "3EYE" },
      { label: { fr: "Communes", en: "Municipalities" }, value: "40" },
      { label: { fr: "Adresses civiques", en: "Civic addresses" }, value: { fr: "100 000+", en: "100,000+" } },
    ],
    cover: media(p("fiber-quality-check-3eye", "cover.png"), {
      fr: "Interface de contrôle qualité 3EYE sur un réseau fibre",
      en: "3EYE quality control interface on a fiber network",
    }),
    gallery: [
      media(p("fiber-quality-check-3eye", "consolidation.jpg"), { fr: "Consolidation de la base réseau dans 3EYE", en: "Network database consolidation in 3EYE" }, { fr: "Consolidation de la base réseau", en: "Network database consolidation" }),
      media(p("fiber-quality-check-3eye", "network-database.jpg"), { fr: "Base de données réseau", en: "Network database" }, { fr: "Base de données réseau", en: "Network database" }),
      media(p("fiber-quality-check-3eye", "consistency-check.jpg"), { fr: "Contrôle de cohérence des données", en: "Data consistency check" }, { fr: "Contrôle de cohérence", en: "Consistency check" }),
      media(p("fiber-quality-check-3eye", "network-quality.png"), { fr: "Indicateurs de qualité réseau", en: "Network quality indicators" }, { fr: "Qualité réseau", en: "Network quality" }),
    ],
    sections: [
      {
        title: { fr: "Méthode", en: "Method" },
        kind: "steps",
        items: {
          fr: [
            "Import des données et paramétrage des règles de contrôle",
            "Contrôles topologiques et attributaires",
            "Correction et mise à jour de la base",
            "Rapports de conformité et export",
          ],
          en: [
            "Data import and control rule configuration",
            "Topological and attribute checks",
            "Database correction and update",
            "Compliance reports and export",
          ],
        },
      },
    ],
    tags: ["3EYE", "QA", "Database"],
  },
  {
    id: "fiber-pni-infrastructure",
    service: "fiber",
    slug: { fr: "infrastructure-fibre-pni", en: "fiber-pni-infrastructure" },
    title: { fr: "Infrastructure existante sur PNI", en: "Existing infrastructure on PNI" },
    tagline: {
      fr: "Consolidation du réseau physique : poteaux TIM et ENEL, chambres, fourreaux.",
      en: "Physical network consolidation: TIM and ENEL poles, chambers, ducts.",
    },
    summary: {
      fr: "Physical Network Inventory (PNI) représente le réseau physique du switch jusqu'au client dans une base unique. Nous y saisissons l'infrastructure existante et gérons les projets directement sur la plateforme, via l'interface web OpenFiber.",
      en: "Physical Network Inventory (PNI) represents the physical network from the switch to the customer in a single database. We capture existing infrastructure in it and manage projects directly on the platform, through the OpenFiber web interface.",
    },
    location: ITALY,
    status: "completed",
    highlight: { value: { fr: "200 000+ km", en: "200,000+ km" }, label: { fr: "d'infrastructures dessinées", en: "of infrastructure drawn" } },
    facts: [
      { label: { fr: "Plateforme", en: "Platform" }, value: "PNI / OpenFiber" },
      { label: { fr: "Réseaux", en: "Networks" }, value: "TIM, ENEL" },
      { label: { fr: "Infrastructures dessinées", en: "Infrastructure drawn" }, value: { fr: "200 000+ km", en: "200,000+ km" }, note: { fr: "aérien et souterrain, tous projets fibre", en: "aerial and underground, all fiber projects" } },
    ],
    cover: media(p("fiber-pni-infrastructure", "cover.png"), { fr: "Infrastructure fibre saisie dans PNI", en: "Fiber infrastructure captured in PNI" }),
    gallery: [
      media(p("fiber-pni-infrastructure", "pni-connection.png"), { fr: "Connexion à PNI", en: "Connecting to PNI" }, { fr: "Connexion sécurisée à PNI", en: "Secure PNI connection" }),
      media(p("fiber-pni-infrastructure", "pni-project.png"), { fr: "Création de projet sur PNI", en: "Project creation on PNI" }, { fr: "Création et suivi de projet", en: "Project creation and tracking" }),
    ],
    sections: [
      {
        title: { fr: "Ce que nous saisissons sur PNI", en: "What we capture on PNI" },
        body: {
          fr: "Chaque élément est rattaché à son propriétaire (EOF, commune, opérateur) pour planifier les interventions et la maintenance.",
          en: "Each element is linked to its owner (EOF, municipality, operator) so interventions and maintenance can be planned.",
        },
        images: [
          media(p("fiber-pni-infrastructure", "public-lighting.png"), { fr: "Réseau d'éclairage public dans PNI", en: "Public lighting network in PNI" }, { fr: "Éclairage public", en: "Public lighting" }),
          media(p("fiber-pni-infrastructure", "technical-chambers.png"), { fr: "Chambres techniques dans PNI", en: "Technical chambers in PNI" }, { fr: "Chambres techniques", en: "Technical chambers" }),
          media(p("fiber-pni-infrastructure", "tim-infrastructure.png"), { fr: "Éléments du réseau TIM", en: "TIM network elements" }, { fr: "Infrastructure TIM", en: "TIM infrastructure" }),
          media(p("fiber-pni-infrastructure", "tim-enel-poles.png"), { fr: "Poteaux TIM et ENEL partagés", en: "Shared TIM and ENEL poles" }, { fr: "Poteaux TIM / ENEL", en: "TIM / ENEL poles" }),
        ],
      },
    ],
    tags: ["PNI", "OpenFiber", "TIM", "ENEL"],
  },
  {
    id: "ftth-network-design",
    service: "fiber",
    slug: { fr: "conception-reseau-ftth", en: "ftth-network-design" },
    title: { fr: "Conception de réseau FTTH", en: "FTTH network design" },
    tagline: {
      fr: "Architecture et dimensionnement des zones d'étude, du POP au point de terminaison.",
      en: "Architecture and sizing of study areas, from the POP to the termination point.",
    },
    summary: {
      fr: "Nous découpons chaque zone d'étude selon une hiérarchie POP, PFP et PFS, puis plaçons les points de livraison, de distribution et de terminaison selon des règles précises de capacité et de distance. Plus de 30 municipalités ont été conçues et raccordées au réseau FTTH.",
      en: "We split each study area into a POP, PFP and PFS hierarchy, then place delivery, distribution and termination points following strict capacity and distance rules. Over 30 municipalities have been designed and connected to the FTTH network.",
    },
    location: ITALY,
    status: "completed",
    featured: true,
    highlight: { value: "30+", label: { fr: "municipalités raccordées", en: "municipalities connected" } },
    facts: [
      { label: { fr: "Municipalités", en: "Municipalities" }, value: "30+", note: { fr: "conçues et raccordées", en: "designed and connected" } },
      { label: { fr: "Capacité POP", en: "POP capacity" }, value: "4 096 UI" },
      { label: { fr: "Distance PDI max.", en: "Max. PDI distance" }, value: "100 m", note: { fr: "depuis un PTA", en: "from a PTA" } },
    ],
    cover: media(p("ftth-network-design", "cover.png"), { fr: "Plan de conception d'un réseau FTTH", en: "FTTH network design plan" }),
    gallery: [
      media(p("ftth-network-design", "pop-pfp-pfs.png"), { fr: "Hiérarchie POP, PFP et PFS", en: "POP, PFP and PFS hierarchy" }, { fr: "Zones POP / PFP / PFS", en: "POP / PFP / PFS areas" }),
      media(p("ftth-network-design", "delivery-point.png"), { fr: "Point de livraison", en: "Delivery point" }, { fr: "Point de livraison", en: "Delivery point" }),
    ],
    comparison: {
      title: { fr: "Capacité par niveau de la hiérarchie", en: "Capacity per hierarchy level" },
      description: {
        fr: "Unités immobilières (UI) desservies par chaque niveau. Chaque niveau divise la capacité par quatre.",
        en: "Housing units (UI) served by each level. Each level divides capacity by four.",
      },
      entities: [{ id: "capacity", name: "UI" }],
      metrics: [
        { label: { fr: "POP", en: "POP" }, unit: { fr: "UI", en: "UI" }, values: [4096] },
        { label: { fr: "PFP", en: "PFP" }, unit: { fr: "UI", en: "UI" }, values: [1024] },
        { label: { fr: "PFS", en: "PFS" }, unit: { fr: "UI", en: "UI" }, values: [256] },
      ],
    },
    sections: [
      {
        title: { fr: "Point de livraison", en: "Delivery point" },
        kind: "list",
        items: {
          fr: [
            "5 maisons maximum par point",
            "Relation virtuelle à partir de 6 maisons",
            "Aérien : façade ou support TIM / ENEL",
            "Enterré : local technique",
          ],
          en: [
            "Up to 5 houses per point",
            "Virtual relation from 6 houses",
            "Aerial: façade or TIM / ENEL support",
            "Underground: technical room",
          ],
        },
      },
      {
        title: { fr: "PTA : point de terminaison d'abonné", en: "PTA: subscriber termination point" },
        body: {
          fr: "Installation aérienne sur support TIM, ENEL ou façade (20 UI), ou enterrée en chambre technique 76/40 (40 UI).",
          en: "Aerial installation on a TIM, ENEL or façade support (20 UI), or underground in a 76/40 technical chamber (40 UI).",
        },
        images: [
          media(p("ftth-network-design", "pta-aerial.png"), { fr: "PTA en installation aérienne", en: "Aerial PTA installation" }, { fr: "PTA aérien · 20 UI", en: "Aerial PTA · 20 UI" }),
          media(p("ftth-network-design", "pta-underground.png"), { fr: "PTA en installation enterrée", en: "Underground PTA installation" }, { fr: "PTA enterré · 40 UI", en: "Underground PTA · 40 UI" }),
        ],
      },
      {
        title: { fr: "PDI / PDA : points de distribution", en: "PDI / PDA: distribution points" },
        body: {
          fr: "À 100 m maximum d'un PTA, 12 UI maximum par PDI. Trois supports possibles : poteau (palo), façade (PTA-facciata) ou chambre 40/15 (pozzetto).",
          en: "Within 100 m of a PTA, up to 12 UI per PDI. Three supports: pole (palo), façade (PTA-facciata) or 40/15 chamber (pozzetto).",
        },
        images: [
          media(p("ftth-network-design", "pdi-pole.png"), { fr: "PDI sur poteau", en: "PDI on a pole" }, { fr: "PDI sur poteau", en: "PDI on a pole" }),
          media(p("ftth-network-design", "pda-facade.png"), { fr: "PDA en façade", en: "PDA on a façade" }, { fr: "PDA en façade", en: "PDA on a façade" }),
        ],
      },
      {
        title: { fr: "PTE : point de terminaison d'étage", en: "PTE: floor termination point" },
        body: {
          fr: "Pour les immeubles de plus de 4 UI. Configuration interne (2 accès reliés par canalisation) ou externe (1 accès + 1 PTA enterré, en façade ou aérien).",
          en: "For buildings with more than 4 UI. Internal configuration (2 accesses linked by a duct) or external (1 access + 1 PTA, underground, façade or aerial).",
        },
        images: [
          media(p("ftth-network-design", "pte-internal.png"), { fr: "PTE en configuration interne", en: "Internal PTE configuration" }, { fr: "Configuration interne", en: "Internal configuration" }),
          media(p("ftth-network-design", "pte-external.png"), { fr: "PTE en configuration externe", en: "External PTE configuration" }, { fr: "Configuration externe", en: "External configuration" }),
        ],
      },
    ],
    tags: ["FTTH", "POP", "PFP", "PFS"],
  },
  {
    id: "optical-deployment",
    service: "fiber",
    slug: { fr: "deploiement-optique", en: "optical-deployment" },
    title: { fr: "Déploiement optique", en: "Optical deployment" },
    tagline: {
      fr: "LQM, pose de câbles, épissurage et vérification finale.",
      en: "LQM, cable laying, splicing and final verification.",
    },
    summary: {
      fr: "Nous vérifions la conception avec Quality Manager, concevons les parcours de câblage et dimensionnons les câbles, puis suivons le déploiement jusqu'aux mesures OTDR et à la mise en service.",
      en: "We verify the design with Quality Manager, design cable routes and size the cables, then follow the deployment through to OTDR measurements and commissioning.",
    },
    location: ITALY,
    status: "completed",
    highlight: { value: "OTDR", label: { fr: "mesures de recette", en: "acceptance measurements" } },
    facts: [
      { label: { fr: "Vérification", en: "Verification" }, value: "Quality Manager" },
      { label: { fr: "Mesures", en: "Measurements" }, value: "OTDR / ILM" },
      { label: { fr: "Étapes", en: "Stages" }, value: "4" },
    ],
    cover: media(p("optical-deployment", "cover.png"), { fr: "Plan de déploiement optique", en: "Optical deployment plan" }),
    gallery: [
      media(p("optical-deployment", "design-verification.png"), { fr: "Vérification de la conception dans Quality Manager", en: "Design verification in Quality Manager" }, { fr: "Vérification de la conception", en: "Design verification" }),
      media(p("optical-deployment", "cable-routing.png"), { fr: "Conception des parcours de câblage", en: "Cable route design" }, { fr: "Parcours de câblage", en: "Cable routes" }),
      media(p("optical-deployment", "splicing-plan.png"), { fr: "Plan d'épissurage", en: "Splicing plan" }, { fr: "Plan d'épissurage", en: "Splicing plan" }),
      media(p("optical-deployment", "network-overview.png"), { fr: "Vue d'ensemble du réseau optique", en: "Optical network overview" }, { fr: "Vue d'ensemble", en: "Network overview" }),
    ],
    sections: [
      {
        title: { fr: "Vérification de la conception", en: "Design verification" },
        body: {
          fr: "Quality Manager détecte les erreurs avant le terrain : infrastructures non connectées, adresses civiques manquantes, incohérences de capacité.",
          en: "Quality Manager catches errors before fieldwork: unconnected infrastructure, missing civic addresses, capacity inconsistencies.",
        },
      },
      {
        title: { fr: "Parcours de câblage", en: "Cable routes" },
        body: {
          fr: "Nous traçons les câbles entre les composants principaux, vérifions que le nombre de fibres suffit et choisissons le diamètre adapté à chaque projet.",
          en: "We route cables between the main components, check that the fiber count is sufficient and choose the right diameter for each project.",
        },
      },
      {
        title: { fr: "Déroulement", en: "Sequence" },
        kind: "steps",
        items: {
          fr: [
            "Levés de qualité de mise en œuvre (LQM)",
            "Déploiement et aiguillage des câbles",
            "Connexions, épissures et mesures",
            "Contrôle final et mise en service",
          ],
          en: [
            "Implementation quality surveys (LQM)",
            "Cable deployment and routing",
            "Connections, splicing and measurements",
            "Final check and commissioning",
          ],
        },
      },
      {
        title: { fr: "Contrôles techniques", en: "Technical checks" },
        kind: "checks",
        items: {
          fr: [
            "Mesures OTDR / ILM de l'intégrité des liaisons",
            "Respect des rayons de courbure minimaux",
            "Continuité et propreté des épissures",
          ],
          en: [
            "OTDR / ILM measurements of link integrity",
            "Minimum bend radii respected",
            "Splice continuity and cleanliness",
          ],
        },
      },
    ],
    tags: ["LQM", "OTDR", "Splicing"],
  },

  /* ─────────────────────────── Cartography & GIS ─────────────────────────── */
  {
    id: "lidar-classification",
    service: "cartography",
    slug: { fr: "classification-lidar", en: "lidar-classification" },
    title: { fr: "Classification de nuages de points LiDAR", en: "LiDAR point cloud classification" },
    tagline: {
      fr: "Des données LiDAR brutes à des classes exploitables dans un SIG.",
      en: "From raw LiDAR data to classes ready for GIS.",
    },
    summary: {
      fr: "Nous classifions les nuages de points avec MicroStation (Bentley) pour séparer le sol, la végétation, les bâtiments et le mobilier urbain. Le nuage classifié alimente les analyses géospatiales, la modélisation 3D et les projets de ville intelligente.",
      en: "We classify point clouds with MicroStation (Bentley) to separate ground, vegetation, buildings and street furniture. The classified cloud feeds geospatial analysis, 3D modeling and smart city projects.",
    },
    status: "completed",
    featured: true,
    highlight: { value: "LiDAR", label: { fr: "classification automatique", en: "automated classification" } },
    facts: [
      { label: { fr: "Logiciel", en: "Software" }, value: "MicroStation" },
      { label: { fr: "Classes", en: "Classes" }, value: { fr: "Sol, végétation, bâti, mobilier", en: "Ground, vegetation, buildings, furniture" } },
      { label: { fr: "Usage", en: "Use" }, value: { fr: "SIG et 3D", en: "GIS and 3D" } },
    ],
    cover: media(p("lidar-classification", "cover.png"), { fr: "Nuage de points LiDAR classifié", en: "Classified LiDAR point cloud" }),
    gallery: [
      media(p("lidar-classification", "raw-point-cloud.png"), { fr: "Nuage de points LiDAR brut", en: "Raw LiDAR point cloud" }, { fr: "Nuage brut", en: "Raw cloud" }),
      media(p("lidar-classification", "classified-cloud.png"), { fr: "Nuage de points après classification", en: "Point cloud after classification" }, { fr: "Nuage classifié", en: "Classified cloud" }),
    ],
    sections: [
      {
        title: { fr: "Processus de classification", en: "Classification process" },
        body: {
          fr: "Les algorithmes de MicroStation catégorisent automatiquement chaque point. Chaque entité est ensuite identifiée et isolée pour être intégrée dans les environnements cartographiques.",
          en: "MicroStation algorithms automatically assign each point to a class. Each entity is then identified and isolated so it can be brought into mapping environments.",
        },
        tags: { fr: ["MicroStation", "Automatisation", "SIG"], en: ["MicroStation", "Automation", "GIS"] },
        images: [
          media(p("lidar-classification", "classification-process.png"), { fr: "Classification dans MicroStation", en: "Classification in MicroStation" }, { fr: "Classification dans MicroStation", en: "Classification in MicroStation" }),
        ],
      },
      {
        title: { fr: "Résultats et usages", en: "Results and uses" },
        kind: "list",
        items: {
          fr: [
            "Segmentation précise des entités pour la cartographie et l'analyse 3D",
            "Intégration SIG pour les analyses territoriales et les études urbaines",
            "Jeu de données structuré pour la modélisation 3D et la ville intelligente",
          ],
          en: [
            "Precise entity segmentation for mapping and 3D analysis",
            "GIS integration for territorial analysis and urban studies",
            "A structured dataset for 3D modeling and smart city applications",
          ],
        },
        images: [
          media(p("lidar-classification", "geospatial-analysis.png"), { fr: "Analyse géospatiale des données classifiées", en: "Geospatial analysis of classified data" }, { fr: "Analyse géospatiale", en: "Geospatial analysis" }),
          media(p("lidar-classification", "3d-integration.png"), { fr: "Intégration 3D du nuage classifié", en: "3D integration of the classified cloud" }, { fr: "Intégration 3D", en: "3D integration" }),
        ],
      },
    ],
    tags: ["LiDAR", "MicroStation", "GIS"],
  },
  {
    id: "power-network-infrastructure",
    service: "cartography",
    slug: { fr: "infrastructure-reseau-electrique", en: "power-network-infrastructure" },
    title: { fr: "Relevé des réseaux électriques BT/MT", en: "LV/MV power network survey" },
    tagline: {
      fr: "Inventaire des lignes, poteaux et éclairage public à partir de nuages de points.",
      en: "Inventory of lines, poles and public lighting from point clouds.",
    },
    summary: {
      fr: "Nous représentons les lignes électriques basse et moyenne tension pour faciliter la planification des interventions. L'observation du terrain se fait dans 3EYE et les nuages de points 3D permettent de modéliser chaque poteau et son environnement.",
      en: "We map low and medium voltage power lines to make intervention planning easier. Field observation is done in 3EYE, and 3D point clouds let us model each pole and its surroundings.",
    },
    status: "completed",
    highlight: { value: { fr: "18 000+ km", en: "18,000+ km" }, label: { fr: "d'infrastructures gérées", en: "of infrastructure managed" } },
    facts: [
      { label: { fr: "Réseaux", en: "Networks" }, value: { fr: "BT / MT", en: "LV / MV" } },
      { label: { fr: "Observation", en: "Observation" }, value: "3EYE" },
      { label: { fr: "Infrastructures", en: "Infrastructure" }, value: { fr: "18 000+ km", en: "18,000+ km" }, note: { fr: "conçues et gérées, tous projets", en: "designed and managed, all projects" } },
    ],
    cover: media(p("power-network-infrastructure", "cover.png"), { fr: "Cartographie d'un réseau électrique", en: "Power network map" }),
    gallery: [
      media(p("power-network-infrastructure", "network-visualization.png"), { fr: "Lignes électriques BT/MT", en: "LV/MV power lines" }, { fr: "Visualisation du réseau", en: "Network visualization" }),
      media(p("power-network-infrastructure", "field-observation-3eye.png"), { fr: "Observation du terrain dans 3EYE", en: "Field observation in 3EYE" }, { fr: "Observation terrain · 3EYE", en: "Field observation · 3EYE" }),
      media(p("power-network-infrastructure", "point-cloud.png"), { fr: "Nuage de points d'une rue", en: "Street point cloud" }, { fr: "Nuage de points", en: "Point cloud" }),
      media(p("power-network-infrastructure", "lighting-pole.png"), { fr: "Poteau électrique avec éclairage public", en: "Power pole with public lighting" }, { fr: "Poteau avec éclairage public", en: "Pole with public lighting" }),
    ],
    sections: [],
    tags: ["LV/MV", "3EYE", "Point cloud"],
  },
  {
    id: "aree-grigie-quality-check",
    service: "cartography",
    slug: { fr: "controle-qualite-aree-grigie-lombardie", en: "aree-grigie-lombardy-quality-check" },
    title: { fr: "Contrôle qualité Aree Grigie, Lombardie", en: "Aree Grigie quality check, Lombardy" },
    tagline: {
      fr: "Correction géométrique de shapefiles sur 89 communes.",
      en: "Geometric correction of shapefiles across 89 municipalities.",
    },
    summary: {
      fr: "Dans le cadre du projet Aree Grigie Lombardia, nous avons corrigé la géométrie des shapefiles pour améliorer leur qualité spatiale et la fiabilité des données. Le travail a couvert 89 communes de la région.",
      en: "For the Aree Grigie Lombardia project, we corrected shapefile geometry to improve spatial quality and data reliability. The work covered 89 municipalities in the region.",
    },
    location: { fr: "Lombardie, Italie", en: "Lombardy, Italy" },
    status: "completed",
    featured: true,
    highlight: { value: "89", label: { fr: "communes corrigées", en: "municipalities corrected" } },
    facts: [
      { label: { fr: "Communes", en: "Municipalities" }, value: "89" },
      { label: { fr: "Format", en: "Format" }, value: "Shapefile" },
      { label: { fr: "Région", en: "Region" }, value: { fr: "Lombardie", en: "Lombardy" } },
    ],
    cover: media(p("aree-grigie-quality-check", "cover.png"), { fr: "Contrôle qualité cartographique", en: "Mapping quality check" }),
    gallery: [
      media(p("aree-grigie-quality-check", "gallarate.png"), { fr: "Commune de Gallarate", en: "Municipality of Gallarate" }, { fr: "Gallarate", en: "Gallarate" }),
      media(p("aree-grigie-quality-check", "villanterio.png"), { fr: "Commune de Villanterio", en: "Municipality of Villanterio" }, { fr: "Villanterio", en: "Villanterio" }),
    ],
    comparison: {
      title: { fr: "Deux communes du projet", en: "Two municipalities from the project" },
      description: {
        fr: "Volumes contrôlés à Gallarate et Villanterio.",
        en: "Volumes checked in Gallarate and Villanterio.",
      },
      entities: [
        { id: "gallarate", name: "Gallarate" },
        { id: "villanterio", name: "Villanterio" },
      ],
      metrics: [
        { label: { fr: "Superficie", en: "Area" }, unit: { fr: "ha", en: "ha" }, values: [2100, 1474] },
        { label: { fr: "Poteaux", en: "Poles" }, unit: { fr: "poteaux", en: "poles" }, values: [6689, 854] },
        { label: { fr: "Bâtiments", en: "Buildings" }, unit: { fr: "bâtiments", en: "buildings" }, values: [10449, 1645] },
        { label: { fr: "Réseau routier", en: "Road network" }, unit: { fr: "km", en: "km" }, values: [341, 88] },
      ],
    },
    sections: [],
    tags: ["QA", "Shapefile", "Lombardy"],
  },
  {
    id: "las-ppg-digitization",
    service: "cartography",
    slug: { fr: "digitalisation-las-ppg", en: "las-ppg-digitization" },
    title: { fr: "Digitalisation LAS et PPG", en: "LAS and PPG digitization" },
    tagline: {
      fr: "Numérisation des réseaux LAS, des zones PPG et du bâti pour 69 communes.",
      en: "Digitization of LAS networks, PPG areas and buildings for 69 municipalities.",
    },
    summary: {
      fr: "Nous avons numérisé et intégré les données géospatiales de 69 communes : réseaux LAS, zones PPG et bâti associé. Les couches produites sont prêtes pour l'intégration SIG.",
      en: "We digitized and integrated geospatial data for 69 municipalities: LAS networks, PPG areas and related buildings. The resulting layers are ready for GIS integration.",
    },
    location: GREECE,
    status: "completed",
    featured: true,
    highlight: { value: "69", label: { fr: "communes digitalisées", en: "municipalities digitized" } },
    facts: [
      { label: { fr: "Communes", en: "Municipalities" }, value: "69" },
      { label: { fr: "LAS digitalisé", en: "LAS digitized" }, value: { fr: "18 000+ km", en: "18,000+ km" }, note: { fr: "tous projets", en: "all projects" } },
      { label: { fr: "Bâtiments", en: "Buildings" }, value: { fr: "300 000+", en: "300,000+" }, note: { fr: "tous projets", en: "all projects" } },
    ],
    cover: media(p("las-ppg-digitization", "cover.png"), { fr: "Digitalisation des réseaux LAS et des zones PPG", en: "Digitization of LAS networks and PPG areas" }),
    gallery: [
      media(p("las-ppg-digitization", "veroia.png"), { fr: "Commune de Veroia", en: "Municipality of Veroia" }, { fr: "Veroia", en: "Veroia" }),
      media(p("las-ppg-digitization", "ampelokipoi.png"), { fr: "Commune d'Ampelokipoi", en: "Municipality of Ampelokipoi" }, { fr: "Ampelokipoi", en: "Ampelokipoi" }),
    ],
    comparison: {
      title: { fr: "Deux communes du projet", en: "Two municipalities from the project" },
      description: {
        fr: "Volumes digitalisés à Veroia et Ampelokipoi.",
        en: "Volumes digitized in Veroia and Ampelokipoi.",
      },
      entities: [
        { id: "veroia", name: "Veroia" },
        { id: "ampelokipoi", name: "Ampelokipoi" },
      ],
      metrics: [
        { label: { fr: "Réseau LAS", en: "LAS network" }, unit: { fr: "km", en: "km" }, values: [194, 180] },
        { label: { fr: "Zones PPG", en: "PPG areas" }, unit: { fr: "ha", en: "ha" }, values: [252.2, 304.05] },
        { label: { fr: "Bâtiments", en: "Buildings" }, unit: { fr: "bâtiments", en: "buildings" }, values: [11662, 6996] },
      ],
    },
    sections: [],
    tags: ["LAS", "PPG", "GIS"],
  },

  /* ─────────────────────────────── BIM ─────────────────────────────── */
  {
    id: "rasori-building-conversion",
    areaM2: 21000,
    service: "bim",
    slug: { fr: "reconversion-batiment-rasori", en: "rasori-building-conversion" },
    title: { fr: "Reconversion du bâtiment Rasori", en: "Rasori building conversion" },
    tagline: {
      fr: "Transformation d'un bâtiment en espace éducatif moderne, modélisée en BIM.",
      en: "Turning a building into a modern educational space, modeled in BIM.",
    },
    summary: {
      fr: "Reconversion complète du bâtiment Rasori en espace éducatif : modélisation architecture, structure et MEP, coordination entre disciplines et optimisation des espaces pédagogiques.",
      en: "Full conversion of the Rasori building into an educational space: architecture, structure and MEP modeling, coordination between disciplines and optimization of teaching spaces.",
    },
    location: ITALY,
    status: "completed",
    featured: true,
    highlight: { value: { fr: "21 000 m²", en: "21,000 m²" }, label: { fr: "en 4 semaines", en: "in 4 weeks" } },
    facts: [
      { label: { fr: "Surface", en: "Floor area" }, value: { fr: "21 000 m²", en: "21,000 m²" }, note: { fr: "Sous-sol, RDC et 2 étages", en: "Basement, ground floor and 2 floors" } },
      { label: { fr: "Durée", en: "Duration" }, value: { fr: "4 semaines", en: "4 weeks" } },
      { label: { fr: "Mission", en: "Scope" }, value: { fr: "Architecture, structure, MEP", en: "Architecture, structure, MEP" } },
      { label: { fr: "Livrables", en: "Deliverables" }, value: "IFC · LOD 300–400", note: { fr: "Détection de collisions et documentation", en: "Clash detection and documentation" } },
    ],
    cover: media(p("rasori-building-conversion", "cover.png"), { fr: "Vue 3D du modèle BIM du bâtiment Rasori", en: "3D view of the Rasori building BIM model" }),
    gallery: [
      media(p("rasori-building-conversion", "facade.png"), { fr: "Façade et aménagements extérieurs du bâtiment Rasori", en: "Rasori building façade and outdoor spaces" }, { fr: "Façade et aménagements", en: "Façade and outdoor spaces" }),
      media(p("rasori-building-conversion", "floor-plan.png"), { fr: "Plan intérieur modélisé du bâtiment Rasori", en: "Modeled floor plan of the Rasori building" }, { fr: "Plan intérieur", en: "Floor plan" }),
    ],
    sections: [
      {
        title: { fr: "Réalisations", en: "Outcomes" },
        kind: "list",
        items: {
          fr: [
            "Optimisation des espaces éducatifs et communs",
            "Détection et résolution des conflits techniques dès la conception",
            "Fiches de gestion pour l'exploitation (as-built)",
          ],
          en: [
            "Optimized teaching and shared spaces",
            "Technical clashes found and resolved during design",
            "Operation sheets for facility management (as-built)",
          ],
        },
      },
    ],
    tags: ["Revit", "LOD 400", "MEP"],
  },
  {
    id: "crespi-heritage-site",
    areaM2: 19000,
    service: "bim",
    slug: { fr: "rehabilitation-site-historique-crespi", en: "crespi-heritage-site-rehabilitation" },
    title: { fr: "Réhabilitation du site historique Crespi", en: "Crespi heritage site rehabilitation" },
    tagline: {
      fr: "Sauvegarde numérique d'un site historique avant sa réhabilitation.",
      en: "Digital preservation of a historic site ahead of its rehabilitation.",
    },
    summary: {
      fr: "Capture, documentation et conservation numérique du site Crespi : relevés 3D, maquette BIM as-built et documentation pour la réhabilitation et un futur usage éducatif.",
      en: "Capture, documentation and digital preservation of the Crespi site: 3D surveys, an as-built BIM model and documentation for rehabilitation and future educational use.",
    },
    location: ITALY,
    status: "completed",
    featured: true,
    highlight: { value: { fr: "19 000 m²", en: "19,000 m²" }, label: { fr: "en 4 semaines", en: "in 4 weeks" } },
    facts: [
      { label: { fr: "Surface", en: "Floor area" }, value: { fr: "19 000 m²", en: "19,000 m²" }, note: { fr: "2 sous-sols, RDC et 2 étages", en: "2 basements, ground floor and 2 floors" } },
      { label: { fr: "Durée", en: "Duration" }, value: { fr: "4 semaines", en: "4 weeks" } },
      { label: { fr: "Méthodes", en: "Methods" }, value: { fr: "Laser scan et photogrammétrie", en: "Laser scan and photogrammetry" }, note: { fr: "IFC, nuage de points, orthophotos", en: "IFC, point cloud, orthophotos" } },
      { label: { fr: "Usage final", en: "Final use" }, value: { fr: "Musée, salles pédagogiques, ateliers", en: "Museum, classrooms, workshops" } },
    ],
    cover: media(p("crespi-heritage-site", "cover.png"), { fr: "Relevé d'ensemble du site Crespi", en: "Overall survey of the Crespi site" }),
    gallery: [
      media(p("crespi-heritage-site", "architectural-details.png"), { fr: "Détail architectural du site Crespi", en: "Architectural detail of the Crespi site" }, { fr: "Détails architecturaux", en: "Architectural details" }),
    ],
    sections: [
      {
        title: { fr: "Caractéristiques", en: "Scope" },
        kind: "list",
        items: {
          fr: [
            "Relevé topographique et nuage de points haute résolution",
            "Modélisation BIM pour la conservation, le diagnostic et la restauration",
            "Livrables structurés pour la gestion du patrimoine dans la durée",
          ],
          en: [
            "Topographic survey and high-resolution point cloud",
            "BIM modeling for conservation, diagnosis and restoration",
            "Structured deliverables for long-term heritage management",
          ],
        },
      },
    ],
    tags: ["Heritage", "Scan to BIM", "LOD 400"],
  },
  {
    id: "enav-administrative-building",
    areaM2: 13000,
    service: "bim",
    slug: { fr: "batiment-administratif-enav", en: "enav-administrative-building" },
    title: { fr: "Bâtiment administratif ENAV", en: "ENAV administrative building" },
    tagline: {
      fr: "Transformation BIM d'un bâtiment stratégique du contrôle aérien italien.",
      en: "BIM transformation of a strategic building for Italian air traffic control.",
    },
    summary: {
      fr: "Pour ENAV, gestionnaire du trafic aérien italien, nous avons mené la transformation numérique d'un bâtiment administratif : relevés, modélisation, coordination d'exécution et livrables BIM.",
      en: "For ENAV, the Italian air navigation service provider, we delivered the digital transformation of an administrative building: surveys, modeling, construction coordination and BIM deliverables.",
    },
    location: ITALY,
    client: "ENAV",
    status: "completed",
    highlight: { value: { fr: "13 000 m²", en: "13,000 m²" }, label: { fr: "en 2 semaines", en: "in 2 weeks" } },
    facts: [
      { label: { fr: "Client", en: "Client" }, value: "ENAV", note: { fr: "Ente Nazionale per l'Assistenza al Volo", en: "Ente Nazionale per l'Assistenza al Volo" } },
      { label: { fr: "Surface", en: "Floor area" }, value: { fr: "13 000 m²", en: "13,000 m²" }, note: { fr: "Répartis sur 4 sections", en: "Across 4 sections" } },
      { label: { fr: "Durée", en: "Duration" }, value: { fr: "2 semaines", en: "2 weeks" } },
      { label: { fr: "Livrables", en: "Deliverables" }, value: "IFC · LOD 300–400", note: { fr: "Coordination multi-discipline", en: "Multi-discipline coordination" } },
    ],
    cover: media(p("enav-administrative-building", "cover.png"), { fr: "Vue principale du bâtiment ENAV", en: "Main view of the ENAV building" }),
    gallery: [
      media(p("enav-administrative-building", "exterior-perspective.png"), { fr: "Perspective extérieure du bâtiment", en: "Exterior perspective of the building" }, { fr: "Perspective extérieure", en: "Exterior perspective" }),
    ],
    sections: [
      {
        title: { fr: "Caractéristiques", en: "Scope" },
        kind: "list",
        items: {
          fr: [
            "Relevé laser scan et photogrammétrie",
            "Modélisation architecturale et structurelle",
            "Gestion des interférences et rapports de collisions",
          ],
          en: [
            "Laser scan and photogrammetry survey",
            "Architectural and structural modeling",
            "Interference management and clash reports",
          ],
        },
      },
    ],
    tags: ["ENAV", "Revit", "LOD 400"],
  },
  {
    id: "structural-as-built-model",
    areaM2: 8000,
    service: "bim",
    slug: { fr: "maquette-structure-as-built", en: "structural-as-built-model" },
    title: { fr: "Maquette structure as-built", en: "Structural as-built model" },
    tagline: {
      fr: "Modèle as-built LOD 500 issu d'un nuage de points, pour une étude de renforcement.",
      en: "LOD 500 as-built model from a point cloud, for a reinforcement study.",
    },
    summary: {
      fr: "Nous avons produit le modèle as-built d'un bâtiment complet à partir d'un nuage de points. La maquette sert de base à l'étude et à la préparation des renforcements structurels.",
      en: "We produced the as-built model of a full building from a point cloud. The model is the basis for studying and preparing structural reinforcements.",
    },
    status: "completed",
    highlight: { value: { fr: "8 000 m²", en: "8,000 m²" }, label: { fr: "en 2 semaines", en: "in 2 weeks" } },
    facts: [
      { label: { fr: "Surface", en: "Floor area" }, value: { fr: "8 000 m²", en: "8,000 m²" }, note: { fr: "Bâtiment complet", en: "Full building" } },
      { label: { fr: "Durée", en: "Duration" }, value: { fr: "2 semaines", en: "2 weeks" } },
      { label: { fr: "Niveau de détail", en: "Level of detail" }, value: "LOD 500", note: { fr: "Depuis nuage de points", en: "From point cloud" } },
      { label: { fr: "Objectif", en: "Purpose" }, value: { fr: "Étude de renforcement", en: "Reinforcement study" } },
    ],
    cover: media(p("structural-as-built-model", "cover.png"), { fr: "Maquette structurelle as-built", en: "Structural as-built model" }),
    gallery: [
      media(p("structural-as-built-model", "point-cloud-structure.png"), { fr: "Structure modélisée depuis le nuage de points", en: "Structure modeled from the point cloud" }, { fr: "Structure issue du nuage de points", en: "Structure from the point cloud" }),
      media(p("structural-as-built-model", "reinforcement-preparation.png"), { fr: "Préparation de la maquette pour l'étude de renforcement", en: "Model prepared for the reinforcement study" }, { fr: "Préparation du renforcement", en: "Reinforcement preparation" }),
    ],
    sections: [
      {
        title: { fr: "Réalisations", en: "Outcomes" },
        kind: "list",
        items: {
          fr: [
            "Scan to BIM au millimètre près",
            "Modèle as-built au LOD 500",
            "Base de travail pour l'étude de renforcement structurel",
          ],
          en: [
            "Scan to BIM with millimeter accuracy",
            "As-built model at LOD 500",
            "A working basis for the structural reinforcement study",
          ],
        },
      },
    ],
    tags: ["Scan to BIM", "LOD 500", "Structure"],
  },
  {
    id: "telecom-bim-lod500",
    service: "bim",
    slug: { fr: "maquettes-bim-telecom-lod500", en: "telecom-bim-models-lod500" },
    title: { fr: "2 500 maquettes BIM télécom au LOD 500", en: "2,500 telecom BIM models at LOD 500" },
    tagline: {
      fr: "Une base patrimoniale fiable pour les infrastructures télécom d'INWIT.",
      en: "A reliable asset base for INWIT's telecom infrastructure.",
    },
    summary: {
      fr: "En un an, nous avons modélisé plus de 2 500 sites télécom au LOD 500 pour INWIT : modèles as-built de l'existant, modèles des futures installations et reconstitution des sites sans documentation.",
      en: "In one year, we modeled over 2,500 telecom sites at LOD 500 for INWIT: as-built models of existing sites, models of future installations and reconstruction of sites with no documentation.",
    },
    location: ITALY,
    client: "INWIT",
    status: "completed",
    featured: true,
    highlight: { value: { fr: "2 500", en: "2,500" }, label: { fr: "maquettes en 1 an", en: "models in 1 year" } },
    facts: [
      { label: { fr: "Client", en: "Client" }, value: "INWIT" },
      { label: { fr: "Maquettes", en: "Models" }, value: { fr: "2 500+", en: "2,500+" } },
      { label: { fr: "Durée", en: "Duration" }, value: { fr: "1 an", en: "1 year" } },
      { label: { fr: "Niveau de détail", en: "Level of detail" }, value: "LOD 500" },
    ],
    cover: media(p("telecom-bim-lod500", "cover.png"), { fr: "Maquette BIM d'un site télécom", en: "BIM model of a telecom site" }),
    gallery: [
      media(p("telecom-bim-lod500", "lod500-model.png"), { fr: "Maquette BIM détaillée au LOD 500", en: "Detailed BIM model at LOD 500" }, { fr: "Maquette LOD 500", en: "LOD 500 model" }),
      media(p("telecom-bim-lod500", "telecom-reconstruction.png"), { fr: "Reconstitution d'une infrastructure télécom", en: "Reconstruction of a telecom structure" }, { fr: "Reconstitution d'infrastructure", en: "Infrastructure reconstruction" }),
    ],
    sections: [
      {
        title: { fr: "Objectifs", en: "Objectives" },
        kind: "list",
        items: {
          fr: [
            "Documenter l'existant avec des modèles as-built fiables",
            "Modéliser les futures installations et extensions du réseau",
            "Reconstituer les sites sans données ou à la documentation incomplète",
          ],
          en: [
            "Document existing sites with reliable as-built models",
            "Model future installations and network extensions",
            "Rebuild sites with missing or incomplete documentation",
          ],
        },
      },
      {
        title: { fr: "Résultats", en: "Results" },
        kind: "list",
        items: {
          fr: [
            "Une vision centralisée et cohérente du patrimoine télécom",
            "Une maintenance préventive et corrective mieux planifiée",
            "Une meilleure coordination entre les intervenants",
            "Une base pour l'extension future du réseau",
          ],
          en: [
            "A single, consistent view of the telecom asset base",
            "Better planned preventive and corrective maintenance",
            "Smoother coordination between stakeholders",
            "A foundation for future network expansion",
          ],
        },
      },
    ],
    tags: ["INWIT", "LOD 500", "Telecom"],
  },
  {
    id: "mep-execution-model",
    service: "bim",
    slug: { fr: "maquette-execution-mep", en: "mep-execution-model" },
    title: { fr: "Maquette d'exécution MEP", en: "MEP execution model" },
    tagline: {
      fr: "Coordination des réseaux CVC, électricité et plomberie avant le chantier.",
      en: "Coordinating HVAC, electrical and plumbing before construction.",
    },
    summary: {
      fr: "Nous développons la maquette d'exécution de tous les systèmes techniques d'un bâtiment, avec les dimensions réelles des équipements, des réseaux et des réservations. Les conflits sont résolus dans la maquette, pas sur le chantier.",
      en: "We build the execution model of every technical system in a building, with the real dimensions of equipment, networks and openings. Clashes are solved in the model, not on site.",
    },
    status: "ongoing",
    highlight: { value: "LOD 400", label: { fr: "projet en cours", en: "ongoing project" } },
    facts: [
      { label: { fr: "Disciplines", en: "Disciplines" }, value: { fr: "CVC, électricité, plomberie", en: "HVAC, electrical, plumbing" } },
      { label: { fr: "Niveau de détail", en: "Level of detail" }, value: "LOD 400" },
      { label: { fr: "Statut", en: "Status" }, value: { fr: "En cours", en: "Ongoing" } },
    ],
    cover: media(p("mep-execution-model", "cover.png"), { fr: "Coordination des systèmes MEP", en: "MEP systems coordination" }),
    gallery: [
      media(p("mep-execution-model", "equipment-networks.png"), { fr: "Détail des équipements et réseaux MEP", en: "MEP equipment and network detail" }, { fr: "Équipements et réseaux", en: "Equipment and networks" }),
      media(p("mep-execution-model", "coordination.png"), { fr: "Vue de coordination MEP", en: "MEP coordination view" }, { fr: "Coordination MEP", en: "MEP coordination" }),
    ],
    sections: [
      {
        title: { fr: "Objectifs", en: "Objectives" },
        kind: "list",
        items: {
          fr: [
            "Coordonner les disciplines techniques (CVC, électricité, plomberie)",
            "Produire un modèle d'exécution fidèle aux contraintes du chantier",
            "Anticiper les conflits et collisions dans la maquette",
          ],
          en: [
            "Coordinate technical disciplines (HVAC, electrical, plumbing)",
            "Produce an execution model that matches site constraints",
            "Catch conflicts and clashes in the model",
          ],
        },
      },
      {
        title: { fr: "Résultats attendus", en: "Expected results" },
        kind: "list",
        items: {
          fr: [
            "Moins d'erreurs pendant la construction",
            "Des phases de mise en œuvre plus courtes",
            "Des plans clairs pour les équipes d'exécution",
          ],
          en: [
            "Fewer errors during construction",
            "Shorter installation phases",
            "Clear drawings for site teams",
          ],
        },
      },
    ],
    tags: ["MEP", "Revit", "LOD 400"],
  },

  /* ─────────────────────────── Photogrammetry ─────────────────────────── */
  {
    id: "kavala-photogrammetry",
    service: "photogrammetry",
    slug: { fr: "photogrammetrie-kavala", en: "kavala-photogrammetry" },
    title: { fr: "Photogrammétrie de la commune de Kavala", en: "Photogrammetry of Kavala" },
    tagline: {
      fr: "Nuage de points, modèle 3D texturé, MNS, MNT et orthomosaïque.",
      en: "Point cloud, textured 3D model, DSM, DTM and orthomosaic.",
    },
    summary: {
      fr: "À partir de prises de vues aériennes, nous avons produit le jeu complet de données 3D de la commune de Kavala.",
      en: "From aerial imagery, we produced the complete 3D dataset of the municipality of Kavala.",
    },
    location: GREECE,
    status: "completed",
    highlight: { value: "DSM · DTM", label: { fr: "et orthomosaïque", en: "and orthomosaic" } },
    facts: [
      { label: { fr: "Commune", en: "Municipality" }, value: "Kavala" },
      { label: { fr: "Livrables", en: "Deliverables" }, value: { fr: "Nuage, 3D, MNS, MNT, ortho", en: "Cloud, 3D, DSM, DTM, ortho" } },
    ],
    cover: media(p("kavala-photogrammetry", "cover.png"), { fr: "Modèle photogrammétrique de Kavala", en: "Photogrammetric model of Kavala" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Livrables", en: "Deliverables" },
        kind: "list",
        items: {
          fr: [
            "Nuage de points restituant chaque détail en 3D",
            "Modèle 3D texturé pour une visualisation immersive",
            "MNS pour les hauteurs (bâti, végétation) et MNT pour le relief naturel",
            "Orthomosaïque géoréférencée haute résolution",
          ],
          en: [
            "Point cloud capturing every detail in 3D",
            "Textured 3D model for immersive viewing",
            "DSM for heights (buildings, vegetation) and DTM for bare terrain",
            "High-resolution georeferenced orthomosaic",
          ],
        },
      },
    ],
    tags: ["DSM", "DTM", "Orthomosaic"],
  },
  {
    id: "kerkyra-photogrammetry",
    service: "photogrammetry",
    slug: { fr: "photogrammetrie-kerkyra", en: "kerkyra-photogrammetry" },
    title: { fr: "Photogrammétrie de la commune de Kerkyra", en: "Photogrammetry of Kerkyra" },
    tagline: {
      fr: "Maillage 3D texturé du centre urbain et orthophotos.",
      en: "Textured 3D mesh of the urban center and orthophotos.",
    },
    summary: {
      fr: "Nuage de points dense, maillage 3D texturé du centre urbain, MNS et orthophotos : un jeu de données prêt pour tout projet de cartographie et d'aménagement.",
      en: "Dense point cloud, textured 3D mesh of the urban center, DSM and orthophotos: a dataset ready for any mapping or planning project.",
    },
    location: GREECE,
    status: "completed",
    highlight: { value: "3D", label: { fr: "maillage texturé", en: "textured mesh" } },
    facts: [
      { label: { fr: "Commune", en: "Municipality" }, value: "Kerkyra" },
      { label: { fr: "Livrables", en: "Deliverables" }, value: { fr: "Nuage dense, maillage 3D, MNS, ortho", en: "Dense cloud, 3D mesh, DSM, ortho" } },
    ],
    cover: media(p("kerkyra-photogrammetry", "cover.png"), { fr: "Modèle photogrammétrique de Kerkyra", en: "Photogrammetric model of Kerkyra" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Livrables", en: "Deliverables" },
        kind: "list",
        items: {
          fr: [
            "Nuage de points dense pour une meilleure précision spatiale",
            "Maillage 3D texturé du centre urbain",
            "MNS et orthophotos pour l'analyse du territoire",
          ],
          en: [
            "Dense point cloud for higher spatial accuracy",
            "Textured 3D mesh of the urban center",
            "DSM and orthophotos for territorial analysis",
          ],
        },
      },
    ],
    tags: ["Point cloud", "3D mesh", "Orthophoto"],
  },

  /* ──────────────────────────── Software ──────────────────────────── */
  {
    id: "tango-task-management",
    service: "software",
    slug: { fr: "tango-gestion-des-taches", en: "tango-task-management" },
    title: { fr: "Tango, gestion et traçabilité des tâches", en: "Tango, task management and traceability" },
    tagline: {
      fr: "L'outil de nos chefs d'équipe et techniciens pour assigner et suivre le travail.",
      en: "The tool our team leads and technicians use to assign and track work.",
    },
    summary: {
      fr: "Tango assigne les tâches aux techniciens selon leurs compétences, leur disponibilité et leur localisation, suit les interventions en temps réel et produit des rapports de performance. Il suit aujourd'hui 53 employés.",
      en: "Tango assigns tasks to technicians based on skills, availability and location, tracks interventions in real time and produces performance reports. It currently tracks 53 employees.",
    },
    status: "completed",
    highlight: { value: "53", label: { fr: "employés suivis", en: "employees tracked" } },
    facts: [
      { label: { fr: "Utilisateurs", en: "Users" }, value: { fr: "Chefs d'équipe et techniciens", en: "Team leads and technicians" } },
      { label: { fr: "Employés suivis", en: "Employees tracked" }, value: "53" },
      { label: { fr: "Modules", en: "Modules" }, value: { fr: "Tâches, tickets, rapports", en: "Tasks, tickets, reports" } },
    ],
    cover: media(p("tango-task-management", "cover.png"), { fr: "Interface de l'application Tango", en: "Tango application interface" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Suivi des tâches en temps réel", en: "Real-time task tracking" },
        body: {
          fr: "Filtres par département, employé et dates d'intervention. Chaque tâche est horodatée avec sa durée d'intervention.",
          en: "Filter by department, employee and intervention dates. Every task is timestamped with its intervention duration.",
        },
        images: [media(p("tango-task-management", "task-tracker.png"), { fr: "Suivi des tâches dans Tango", en: "Task tracker in Tango" }, { fr: "Task Tracker", en: "Task Tracker" })],
      },
      {
        title: { fr: "Tickets en Kanban", en: "Kanban tickets" },
        body: {
          fr: "Colonnes À faire, En cours, En attente et Terminé pour voir l'avancement d'un coup d'œil.",
          en: "To do, In progress, Stand by and Done columns show progress at a glance.",
        },
        tags: { fr: ["Organisation", "Priorités", "Collaboration"], en: ["Organization", "Priorities", "Collaboration"] },
        images: [media(p("tango-task-management", "kanban-tickets.png"), { fr: "Tableau Kanban des tickets dans Tango", en: "Kanban ticket board in Tango" }, { fr: "Ticket Manager", en: "Ticket Manager" })],
      },
      {
        title: { fr: "Rapports de performance", en: "Performance reports" },
        body: {
          fr: "Jours travaillés par employé et par tâche, temps moyen d'intervention, taux de résolution.",
          en: "Days worked per employee and per task, average intervention time, resolution rate.",
        },
        images: [media(p("tango-task-management", "analytics.png"), { fr: "Tableaux de bord de performance dans Tango", en: "Performance dashboards in Tango" }, { fr: "Analytics", en: "Analytics" })],
      },
    ],
    tags: ["Web app", "Kanban", "Analytics"],
  },
  {
    id: "smartown-gis-web-app",
    service: "software",
    slug: { fr: "smartown-application-web-sig", en: "smartown-gis-web-app" },
    title: { fr: "Smartown, application web SIG", en: "Smartown, GIS web application" },
    tagline: {
      fr: "Créer, gérer et visualiser des projets cartographiques dans le navigateur.",
      en: "Create, manage and view mapping projects in the browser.",
    },
    summary: {
      fr: "Smartown affiche des projets cartographiques volumineux sans ralentir, avec panoramas et nuages de points en 3D, édition de formes, import et export de shapefiles et import d'orthomosaïques.",
      en: "Smartown displays large mapping projects without slowing down, with 3D panoramas and point clouds, shape editing, shapefile import and export, and orthomosaic import.",
    },
    status: "completed",
    featured: true,
    highlight: { value: "Web SIG", label: { fr: "application", en: "application" } },
    facts: [
      { label: { fr: "Type", en: "Type" }, value: { fr: "Application web SIG", en: "GIS web application" } },
      { label: { fr: "Formats", en: "Formats" }, value: { fr: "Shapefile, orthomosaïques", en: "Shapefile, orthomosaics" } },
      { label: { fr: "Visualisation", en: "Viewing" }, value: { fr: "Panoramas et nuages 3D", en: "3D panoramas and clouds" } },
    ],
    cover: media(p("smartown-gis-web-app", "cover.jpg"), { fr: "Carte SIG dans l'application Smartown", en: "GIS map in the Smartown application" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Panoramas et nuages de points en 3D", en: "3D panoramas and point clouds" },
        body: {
          fr: "Les panoramas s'affichent avec les formes et les nuages de points en 3D.",
          en: "Panoramas are shown together with shapes and point clouds in 3D.",
        },
        images: [media(p("smartown-gis-web-app", "3d-panoramas.png"), { fr: "Visualisation 3D et panoramas dans Smartown", en: "3D view and panoramas in Smartown" }, { fr: "Panoramas 3D", en: "3D panoramas" })],
      },
      {
        title: { fr: "Création et gestion des formes", en: "Shape creation and editing" },
        body: {
          fr: "Dessiner, modifier et déplacer des polygones et des formes personnalisées.",
          en: "Draw, edit and move polygons and custom shapes.",
        },
        tags: { fr: ["Dessiner", "Modifier", "Déplacer"], en: ["Draw", "Edit", "Move"] },
        images: [
          media(p("smartown-gis-web-app", "shape-creation.png"), { fr: "Création de formes dans Smartown", en: "Shape creation in Smartown" }, { fr: "Création de formes", en: "Shape creation" }),
          media(p("smartown-gis-web-app", "shape-management.png"), { fr: "Gestion des formes cartographiques", en: "Managing map shapes" }, { fr: "Gestion des formes", en: "Shape management" }),
        ],
      },
      {
        title: { fr: "Projets volumineux", en: "Large projects" },
        body: {
          fr: "L'affichage reste fluide même avec de grands volumes de données.",
          en: "Display stays smooth even with large data volumes.",
        },
        images: [media(p("smartown-gis-web-app", "large-projects.png"), { fr: "Projet cartographique volumineux dans Smartown", en: "Large mapping project in Smartown" }, { fr: "Projet volumineux", en: "Large project" })],
      },
      {
        title: { fr: "Shapefiles et orthomosaïques", en: "Shapefiles and orthomosaics" },
        body: {
          fr: "Import et export de shapefiles pour travailler avec les autres outils SIG, et import d'orthomosaïques comme fond de travail.",
          en: "Shapefile import and export to work alongside other GIS tools, and orthomosaic import as a base layer.",
        },
        images: [
          media(p("smartown-gis-web-app", "shapefile-import-export.png"), { fr: "Import et export de shapefiles", en: "Shapefile import and export" }, { fr: "Import / export Shapefile", en: "Shapefile import / export" }),
          media(p("smartown-gis-web-app", "orthomosaic-import.png"), { fr: "Orthomosaïque importée dans Smartown", en: "Orthomosaic imported into Smartown" }, { fr: "Import d'orthomosaïque", en: "Orthomosaic import" }),
        ],
      },
    ],
    tags: ["Web GIS", "Shapefile", "3D"],
  },
];

export const getProjectBySlug = (slug: string, locale: Locale) =>
  projects.find((p) => p.slug[locale] === slug);

export const getProjectsByService = (service: ServiceId) =>
  projects.filter((p) => p.service === service);

export const featuredProjects = () => projects.filter((p) => p.featured);

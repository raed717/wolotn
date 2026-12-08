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

const ITALY: Localized = { fr: "Italie", en: "Italy", it: "Italia" };
const GREECE: Localized = { fr: "Grèce", en: "Greece", it: "Grecia" };
const p = (folder: string, file: string) => `/images/projects/${folder}/${file}`;

export const projects: Project[] = [
  /* ───────────────────────────── Fiber optics ───────────────────────────── */
  {
    id: "fiber-quality-check-3eye",
    service: "fiber",
    slug: { fr: "controle-qualite-fibre-3eye", en: "fiber-quality-check-3eye", it: "controllo-qualita-fibra-3eye" },
    title: { fr: "Contrôle qualité réseau avec 3EYE", en: "Network quality check with 3EYE", it: "Controllo qualità della rete con 3EYE" },
    tagline: {
      fr: "Vérification, correction et consolidation des bases de données fibre.",
      en: "Verification, correction and consolidation of fiber network databases.",
      it: "Verifica, correzione e consolidamento dei database della rete in fibra.",
    },
    summary: {
      fr: "Nous contrôlons les données réseau fibre (structures, tronçons, équipements) avec le logiciel 3EYE, corrigeons les incohérences et mettons à jour les bases. Le contrôle a couvert 40 communes et plus de 100 000 adresses civiques.",
      en: "We check fiber network data (structures, segments, equipment) with 3EYE software, fix inconsistencies and update the databases. The check covered 40 municipalities and over 100,000 civic addresses.",
      it: "Verifichiamo i dati della rete in fibra (infrastrutture, tratte, apparati) con il software 3EYE, correggiamo le incongruenze e aggiorniamo i database. Il controllo ha riguardato 40 comuni e oltre 100.000 numeri civici.",
    },
    location: ITALY,
    status: "completed",
    highlight: { value: "40", label: { fr: "communes contrôlées", en: "municipalities checked", it: "comuni verificati" } },
    facts: [
      { label: { fr: "Outil", en: "Tool", it: "Strumento" }, value: "3EYE" },
      { label: { fr: "Communes", en: "Municipalities", it: "Comuni" }, value: "40" },
      { label: { fr: "Adresses civiques", en: "Civic addresses", it: "Numeri civici" }, value: { fr: "100 000+", en: "100,000+", it: "100.000+" } },
    ],
    cover: media(p("fiber-quality-check-3eye", "cover.png"), {
      fr: "Interface de contrôle qualité 3EYE sur un réseau fibre",
      en: "3EYE quality control interface on a fiber network",
      it: "Interfaccia di controllo qualità 3EYE su una rete in fibra",
    }),
    gallery: [
      media(p("fiber-quality-check-3eye", "consolidation.jpg"), { fr: "Consolidation de la base réseau dans 3EYE", en: "Network database consolidation in 3EYE", it: "Consolidamento del database di rete in 3EYE" }, { fr: "Consolidation de la base réseau", en: "Network database consolidation", it: "Consolidamento del database di rete" }),
      media(p("fiber-quality-check-3eye", "network-database.jpg"), { fr: "Base de données réseau", en: "Network database", it: "Database di rete" }, { fr: "Base de données réseau", en: "Network database", it: "Database di rete" }),
      media(p("fiber-quality-check-3eye", "consistency-check.jpg"), { fr: "Contrôle de cohérence des données", en: "Data consistency check", it: "Controllo di coerenza dei dati" }, { fr: "Contrôle de cohérence", en: "Consistency check", it: "Controllo di coerenza" }),
      media(p("fiber-quality-check-3eye", "network-quality.png"), { fr: "Indicateurs de qualité réseau", en: "Network quality indicators", it: "Indicatori di qualità della rete" }, { fr: "Qualité réseau", en: "Network quality", it: "Qualità della rete" }),
    ],
    sections: [
      {
        title: { fr: "Méthode", en: "Method", it: "Metodo" },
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
          it: [
            "Importazione dei dati e configurazione delle regole di controllo",
            "Controlli topologici e degli attributi",
            "Correzione e aggiornamento del database",
            "Report di conformità ed esportazione",
          ],
        },
      },
    ],
    tags: ["3EYE", "QA", "Database"],
  },
  {
    id: "fiber-pni-infrastructure",
    service: "fiber",
    slug: { fr: "infrastructure-fibre-pni", en: "fiber-pni-infrastructure", it: "infrastruttura-fibra-pni" },
    title: { fr: "Infrastructure existante sur PNI", en: "Existing infrastructure on PNI", it: "Infrastruttura esistente su PNI" },
    tagline: {
      fr: "Consolidation du réseau physique : poteaux TIM et ENEL, chambres, fourreaux.",
      en: "Physical network consolidation: TIM and ENEL poles, chambers, ducts.",
      it: "Consolidamento della rete fisica: pali TIM ed ENEL, pozzetti, tubazioni.",
    },
    summary: {
      fr: "Physical Network Inventory (PNI) représente le réseau physique du switch jusqu'au client dans une base unique. Nous y saisissons l'infrastructure existante et gérons les projets directement sur la plateforme, via l'interface web OpenFiber.",
      en: "Physical Network Inventory (PNI) represents the physical network from the switch to the customer in a single database. We capture existing infrastructure in it and manage projects directly on the platform, through the OpenFiber web interface.",
      it: "Il Physical Network Inventory (PNI) rappresenta la rete fisica dalla centrale al cliente in un unico database. Vi inseriamo l'infrastruttura esistente e gestiamo i progetti direttamente sulla piattaforma, tramite l'interfaccia web di Open Fiber.",
    },
    location: ITALY,
    status: "completed",
    highlight: { value: { fr: "200 000+ km", en: "200,000+ km", it: "200.000+ km" }, label: { fr: "d'infrastructures dessinées", en: "of infrastructure drawn", it: "di infrastrutture disegnate" } },
    facts: [
      { label: { fr: "Plateforme", en: "Platform", it: "Piattaforma" }, value: "PNI / OpenFiber" },
      { label: { fr: "Réseaux", en: "Networks", it: "Reti" }, value: "TIM, ENEL" },
      { label: { fr: "Infrastructures dessinées", en: "Infrastructure drawn", it: "Infrastrutture disegnate" }, value: { fr: "200 000+ km", en: "200,000+ km", it: "200.000+ km" }, note: { fr: "aérien et souterrain, tous projets fibre", en: "aerial and underground, all fiber projects", it: "aeree e interrate, tutti i progetti in fibra" } },
    ],
    cover: media(p("fiber-pni-infrastructure", "cover.png"), { fr: "Infrastructure fibre saisie dans PNI", en: "Fiber infrastructure captured in PNI", it: "Infrastruttura in fibra inserita in PNI" }),
    gallery: [
      media(p("fiber-pni-infrastructure", "pni-connection.png"), { fr: "Connexion à PNI", en: "Connecting to PNI", it: "Connessione a PNI" }, { fr: "Connexion sécurisée à PNI", en: "Secure PNI connection", it: "Connessione sicura a PNI" }),
      media(p("fiber-pni-infrastructure", "pni-project.png"), { fr: "Création de projet sur PNI", en: "Project creation on PNI", it: "Creazione di un progetto su PNI" }, { fr: "Création et suivi de projet", en: "Project creation and tracking", it: "Creazione e monitoraggio dei progetti" }),
    ],
    sections: [
      {
        title: { fr: "Ce que nous saisissons sur PNI", en: "What we capture on PNI", it: "Cosa inseriamo su PNI" },
        body: {
          fr: "Chaque élément est rattaché à son propriétaire (EOF, commune, opérateur) pour planifier les interventions et la maintenance.",
          en: "Each element is linked to its owner (EOF, municipality, operator) so interventions and maintenance can be planned.",
          it: "Ogni elemento è collegato al suo proprietario (EOF, comune, operatore) per pianificare interventi e manutenzione.",
        },
        images: [
          media(p("fiber-pni-infrastructure", "public-lighting.png"), { fr: "Réseau d'éclairage public dans PNI", en: "Public lighting network in PNI", it: "Rete di illuminazione pubblica in PNI" }, { fr: "Éclairage public", en: "Public lighting", it: "Illuminazione pubblica" }),
          media(p("fiber-pni-infrastructure", "technical-chambers.png"), { fr: "Chambres techniques dans PNI", en: "Technical chambers in PNI", it: "Pozzetti tecnici in PNI" }, { fr: "Chambres techniques", en: "Technical chambers", it: "Pozzetti tecnici" }),
          media(p("fiber-pni-infrastructure", "tim-infrastructure.png"), { fr: "Éléments du réseau TIM", en: "TIM network elements", it: "Elementi della rete TIM" }, { fr: "Infrastructure TIM", en: "TIM infrastructure", it: "Infrastruttura TIM" }),
          media(p("fiber-pni-infrastructure", "tim-enel-poles.png"), { fr: "Poteaux TIM et ENEL partagés", en: "Shared TIM and ENEL poles", it: "Pali condivisi TIM ed ENEL" }, { fr: "Poteaux TIM / ENEL", en: "TIM / ENEL poles", it: "Pali TIM / ENEL" }),
        ],
      },
    ],
    tags: ["PNI", "OpenFiber", "TIM", "ENEL"],
  },
  {
    id: "ftth-network-design",
    service: "fiber",
    slug: { fr: "conception-reseau-ftth", en: "ftth-network-design", it: "progettazione-rete-ftth" },
    title: { fr: "Conception de réseau FTTH", en: "FTTH network design", it: "Progettazione della rete FTTH" },
    tagline: {
      fr: "Architecture et dimensionnement des zones d'étude, du POP au point de terminaison.",
      en: "Architecture and sizing of study areas, from the POP to the termination point.",
      it: "Architettura e dimensionamento delle aree di studio, dal POP al punto di terminazione.",
    },
    summary: {
      fr: "Nous découpons chaque zone d'étude selon une hiérarchie POP, PFP et PFS, puis plaçons les points de livraison, de distribution et de terminaison selon des règles précises de capacité et de distance. Plus de 30 municipalités ont été conçues et raccordées au réseau FTTH.",
      en: "We split each study area into a POP, PFP and PFS hierarchy, then place delivery, distribution and termination points following strict capacity and distance rules. Over 30 municipalities have been designed and connected to the FTTH network.",
      it: "Suddividiamo ogni area di studio in una gerarchia POP, PFP e PFS, poi posizioniamo i punti di consegna, distribuzione e terminazione secondo rigide regole di capacità e distanza. Oltre 30 comuni sono stati progettati e collegati alla rete FTTH.",
    },
    location: ITALY,
    status: "completed",
    featured: true,
    highlight: { value: "30+", label: { fr: "municipalités raccordées", en: "municipalities connected", it: "comuni collegati" } },
    facts: [
      { label: { fr: "Municipalités", en: "Municipalities", it: "Comuni" }, value: "30+", note: { fr: "conçues et raccordées", en: "designed and connected", it: "progettati e collegati" } },
      { label: { fr: "Capacité POP", en: "POP capacity", it: "Capacità del POP" }, value: "4 096 UI" },
      { label: { fr: "Distance PDI max.", en: "Max. PDI distance", it: "Distanza max. PDI" }, value: "100 m", note: { fr: "depuis un PTA", en: "from a PTA", it: "da un PTA" } },
    ],
    cover: media(p("ftth-network-design", "cover.png"), { fr: "Plan de conception d'un réseau FTTH", en: "FTTH network design plan", it: "Planimetria di progetto della rete FTTH" }),
    gallery: [
      media(p("ftth-network-design", "pop-pfp-pfs.png"), { fr: "Hiérarchie POP, PFP et PFS", en: "POP, PFP and PFS hierarchy", it: "Gerarchia POP, PFP e PFS" }, { fr: "Zones POP / PFP / PFS", en: "POP / PFP / PFS areas", it: "Aree POP / PFP / PFS" }),
      media(p("ftth-network-design", "delivery-point.png"), { fr: "Point de livraison", en: "Delivery point", it: "Punto di consegna" }, { fr: "Point de livraison", en: "Delivery point", it: "Punto di consegna" }),
      media(
        p("ftth-network-design", "pfs-areas-marradi.jpg"),
        { fr: "Zones PFS de la commune de Marradi dans l'outil de planification SIG", en: "PFS areas of the municipality of Marradi in the GIS planning tool", it: "Aree PFS del comune di Marradi nello strumento di pianificazione GIS" },
        { fr: "Zones PFS · Marradi", en: "PFS areas · Marradi", it: "Aree PFS · Marradi" },
      ),
      media(
        p("ftth-network-design", "pfs-design-detail.jpg"),
        { fr: "Détail de conception autour du PFS FI_20 avec POP et PFP", en: "Design detail around PFS FI_20 with POP and PFP", it: "Dettaglio di progetto intorno al PFS FI_20 con POP e PFP" },
        { fr: "Conception autour du PFS FI_20", en: "Design around PFS FI_20", it: "Progetto intorno al PFS FI_20" },
      ),
    ],
    comparison: {
      title: { fr: "Capacité par niveau de la hiérarchie", en: "Capacity per hierarchy level", it: "Capacità per livello gerarchico" },
      description: {
        fr: "Unités immobilières (UI) desservies par chaque niveau. Chaque niveau divise la capacité par quatre.",
        en: "Housing units (UI) served by each level. Each level divides capacity by four.",
        it: "Unità immobiliari (UI) servite da ciascun livello. Ogni livello divide la capacità per quattro.",
      },
      entities: [{ id: "capacity", name: "UI" }],
      metrics: [
        { label: { fr: "POP", en: "POP", it: "POP" }, unit: { fr: "UI", en: "UI", it: "UI" }, values: [4096] },
        { label: { fr: "PFP", en: "PFP", it: "PFP" }, unit: { fr: "UI", en: "UI", it: "UI" }, values: [1024] },
        { label: { fr: "PFS", en: "PFS", it: "PFS" }, unit: { fr: "UI", en: "UI", it: "UI" }, values: [256] },
      ],
    },
    sections: [
      {
        title: { fr: "Point de livraison", en: "Delivery point", it: "Punto di consegna" },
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
          it: [
            "Fino a 5 abitazioni per punto",
            "Relazione virtuale da 6 abitazioni",
            "Aereo: facciata o supporto TIM / ENEL",
            "Interrato: locale tecnico",
          ],
        },
      },
      {
        title: { fr: "PTA : point de terminaison d'abonné", en: "PTA: subscriber termination point", it: "PTA: punto di terminazione d'utente" },
        body: {
          fr: "Installation aérienne sur support TIM, ENEL ou façade (20 UI), ou enterrée en chambre technique 76/40 (40 UI).",
          en: "Aerial installation on a TIM, ENEL or façade support (20 UI), or underground in a 76/40 technical chamber (40 UI).",
          it: "Installazione aerea su supporto TIM, ENEL o in facciata (20 UI), oppure interrata in un pozzetto tecnico 76/40 (40 UI).",
        },
        images: [
          media(p("ftth-network-design", "pta-aerial.png"), { fr: "PTA en installation aérienne", en: "Aerial PTA installation", it: "Installazione aerea del PTA" }, { fr: "PTA aérien · 20 UI", en: "Aerial PTA · 20 UI", it: "PTA aereo · 20 UI" }),
          media(p("ftth-network-design", "pta-underground.png"), { fr: "PTA en installation enterrée", en: "Underground PTA installation", it: "Installazione interrata del PTA" }, { fr: "PTA enterré · 40 UI", en: "Underground PTA · 40 UI", it: "PTA interrato · 40 UI" }),
        ],
      },
      {
        title: { fr: "PDI / PDA : points de distribution", en: "PDI / PDA: distribution points", it: "PDI / PDA: punti di distribuzione" },
        body: {
          fr: "À 100 m maximum d'un PTA, 12 UI maximum par PDI. Trois supports possibles : poteau (palo), façade (PTA-facciata) ou chambre 40/15 (pozzetto).",
          en: "Within 100 m of a PTA, up to 12 UI per PDI. Three supports: pole (palo), façade (PTA-facciata) or 40/15 chamber (pozzetto).",
          it: "Entro 100 m da un PTA, fino a 12 UI per PDI. Tre supporti: palo, facciata (PTA-facciata) o pozzetto 40/15.",
        },
        images: [
          media(p("ftth-network-design", "pdi-pole.png"), { fr: "PDI sur poteau", en: "PDI on a pole", it: "PDI su palo" }, { fr: "PDI sur poteau", en: "PDI on a pole", it: "PDI su palo" }),
          media(p("ftth-network-design", "pda-facade.png"), { fr: "PDA en façade", en: "PDA on a façade", it: "PDA in facciata" }, { fr: "PDA en façade", en: "PDA on a façade", it: "PDA in facciata" }),
        ],
      },
      {
        title: { fr: "PTE : point de terminaison d'étage", en: "PTE: floor termination point", it: "PTE: punto di terminazione di edificio" },
        body: {
          fr: "Pour les immeubles de plus de 4 UI. Configuration interne (2 accès reliés par canalisation) ou externe (1 accès + 1 PTA enterré, en façade ou aérien).",
          en: "For buildings with more than 4 UI. Internal configuration (2 accesses linked by a duct) or external (1 access + 1 PTA, underground, façade or aerial).",
          it: "Per edifici con più di 4 UI. Configurazione interna (2 accessi collegati da una tubazione) o esterna (1 accesso + 1 PTA, interrato, in facciata o aereo).",
        },
        images: [
          media(p("ftth-network-design", "pte-internal.png"), { fr: "PTE en configuration interne", en: "Internal PTE configuration", it: "Configurazione interna del PTE" }, { fr: "Configuration interne", en: "Internal configuration", it: "Configurazione interna" }),
          media(p("ftth-network-design", "pte-external.png"), { fr: "PTE en configuration externe", en: "External PTE configuration", it: "Configurazione esterna del PTE" }, { fr: "Configuration externe", en: "External configuration", it: "Configurazione esterna" }),
        ],
      },
    ],
    tags: ["FTTH", "POP", "PFP", "PFS"],
  },
  {
    id: "optical-deployment",
    service: "fiber",
    slug: { fr: "deploiement-optique", en: "optical-deployment", it: "posa-ottica" },
    title: { fr: "Déploiement optique", en: "Optical deployment", it: "Posa della rete ottica" },
    tagline: {
      fr: "LQM, pose de câbles, épissurage et vérification finale.",
      en: "LQM, cable laying, splicing and final verification.",
      it: "LQM, posa dei cavi, giunzioni e verifica finale.",
    },
    summary: {
      fr: "Nous vérifions la conception avec Quality Manager, concevons les parcours de câblage et dimensionnons les câbles, puis suivons le déploiement jusqu'aux mesures OTDR et à la mise en service.",
      en: "We verify the design with Quality Manager, design cable routes and size the cables, then follow the deployment through to OTDR measurements and commissioning.",
      it: "Verifichiamo il progetto con Quality Manager, progettiamo i percorsi dei cavi e li dimensioniamo, poi seguiamo la posa fino alle misure OTDR e alla messa in servizio.",
    },
    location: ITALY,
    status: "completed",
    highlight: { value: "OTDR", label: { fr: "mesures de recette", en: "acceptance measurements", it: "misure di collaudo" } },
    facts: [
      { label: { fr: "Vérification", en: "Verification", it: "Verifica" }, value: "Quality Manager" },
      { label: { fr: "Mesures", en: "Measurements", it: "Misure" }, value: "OTDR / ILM" },
      { label: { fr: "Étapes", en: "Stages", it: "Fasi" }, value: "4" },
    ],
    cover: media(p("optical-deployment", "cover.png"), { fr: "Plan de déploiement optique", en: "Optical deployment plan", it: "Planimetria della posa ottica" }),
    gallery: [
      media(p("optical-deployment", "design-verification.png"), { fr: "Vérification de la conception dans Quality Manager", en: "Design verification in Quality Manager", it: "Verifica del progetto in Quality Manager" }, { fr: "Vérification de la conception", en: "Design verification", it: "Verifica del progetto" }),
      media(p("optical-deployment", "cable-routing.png"), { fr: "Conception des parcours de câblage", en: "Cable route design", it: "Progettazione dei percorsi dei cavi" }, { fr: "Parcours de câblage", en: "Cable routes", it: "Percorsi dei cavi" }),
      media(p("optical-deployment", "splicing-plan.png"), { fr: "Plan d'épissurage", en: "Splicing plan", it: "Piano di giunzione" }, { fr: "Plan d'épissurage", en: "Splicing plan", it: "Piano di giunzione" }),
      media(p("optical-deployment", "network-overview.png"), { fr: "Vue d'ensemble du réseau optique", en: "Optical network overview", it: "Panoramica della rete ottica" }, { fr: "Vue d'ensemble", en: "Network overview", it: "Panoramica della rete" }),
    ],
    sections: [
      {
        title: { fr: "Vérification de la conception", en: "Design verification", it: "Verifica del progetto" },
        body: {
          fr: "Quality Manager détecte les erreurs avant le terrain : infrastructures non connectées, adresses civiques manquantes, incohérences de capacité.",
          en: "Quality Manager catches errors before fieldwork: unconnected infrastructure, missing civic addresses, capacity inconsistencies.",
          it: "Quality Manager individua gli errori prima del lavoro sul campo: infrastrutture non collegate, numeri civici mancanti, incongruenze di capacità.",
        },
      },
      {
        title: { fr: "Parcours de câblage", en: "Cable routes", it: "Percorsi dei cavi" },
        body: {
          fr: "Nous traçons les câbles entre les composants principaux, vérifions que le nombre de fibres suffit et choisissons le diamètre adapté à chaque projet.",
          en: "We route cables between the main components, check that the fiber count is sufficient and choose the right diameter for each project.",
          it: "Instradiamo i cavi tra i componenti principali, verifichiamo che il numero di fibre sia sufficiente e scegliamo il diametro giusto per ogni progetto.",
        },
      },
      {
        title: { fr: "Déroulement", en: "Sequence", it: "Sequenza" },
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
          it: [
            "Rilievi di qualità della realizzazione (LQM)",
            "Posa e instradamento dei cavi",
            "Collegamenti, giunzioni e misure",
            "Verifica finale e messa in servizio",
          ],
        },
      },
      {
        title: { fr: "Contrôles techniques", en: "Technical checks", it: "Controlli tecnici" },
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
          it: [
            "Misure OTDR / ILM dell'integrità del collegamento",
            "Rispetto dei raggi di curvatura minimi",
            "Continuità e pulizia delle giunzioni",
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
    slug: { fr: "classification-lidar", en: "lidar-classification", it: "classificazione-lidar" },
    title: { fr: "Classification de nuages de points LiDAR", en: "LiDAR point cloud classification", it: "Classificazione di nuvole di punti LiDAR" },
    tagline: {
      fr: "Des données LiDAR brutes à des classes exploitables dans un SIG.",
      en: "From raw LiDAR data to classes ready for GIS.",
      it: "Dai dati LiDAR grezzi a classi pronte per il GIS.",
    },
    summary: {
      fr: "Nous classifions les nuages de points avec MicroStation (Bentley) pour séparer le sol, la végétation, les bâtiments et le mobilier urbain. Le nuage classifié alimente les analyses géospatiales, la modélisation 3D et les projets de ville intelligente.",
      en: "We classify point clouds with MicroStation (Bentley) to separate ground, vegetation, buildings and street furniture. The classified cloud feeds geospatial analysis, 3D modeling and smart city projects.",
      it: "Classifichiamo le nuvole di punti con MicroStation (Bentley) per separare terreno, vegetazione, edifici e arredo urbano. La nuvola classificata alimenta analisi geospaziali, modellazione 3D e progetti smart city.",
    },
    status: "completed",
    featured: true,
    highlight: { value: "LiDAR", label: { fr: "classification automatique", en: "automated classification", it: "classificazione automatica" } },
    facts: [
      { label: { fr: "Logiciel", en: "Software", it: "Software" }, value: "MicroStation" },
      { label: { fr: "Classes", en: "Classes", it: "Classi" }, value: { fr: "Sol, végétation, bâti, mobilier", en: "Ground, vegetation, buildings, furniture", it: "Terreno, vegetazione, edifici, arredo" } },
      { label: { fr: "Usage", en: "Use", it: "Utilizzo" }, value: { fr: "SIG et 3D", en: "GIS and 3D", it: "GIS e 3D" } },
    ],
    cover: media(p("lidar-classification", "cover.png"), { fr: "Nuage de points LiDAR classifié", en: "Classified LiDAR point cloud", it: "Nuvola di punti LiDAR classificata" }),
    gallery: [
      media(p("lidar-classification", "raw-point-cloud.png"), { fr: "Nuage de points LiDAR brut", en: "Raw LiDAR point cloud", it: "Nuvola di punti LiDAR grezza" }, { fr: "Nuage brut", en: "Raw cloud", it: "Nuvola grezza" }),
      media(p("lidar-classification", "classified-cloud.png"), { fr: "Nuage de points après classification", en: "Point cloud after classification", it: "Nuvola di punti dopo la classificazione" }, { fr: "Nuage classifié", en: "Classified cloud", it: "Nuvola classificata" }),
    ],
    sections: [
      {
        title: { fr: "Processus de classification", en: "Classification process", it: "Processo di classificazione" },
        body: {
          fr: "Les algorithmes de MicroStation catégorisent automatiquement chaque point. Chaque entité est ensuite identifiée et isolée pour être intégrée dans les environnements cartographiques.",
          en: "MicroStation algorithms automatically assign each point to a class. Each entity is then identified and isolated so it can be brought into mapping environments.",
          it: "Gli algoritmi di MicroStation assegnano automaticamente ogni punto a una classe. Ogni entità viene poi identificata e isolata per poter essere importata negli ambienti cartografici.",
        },
        tags: { fr: ["MicroStation", "Automatisation", "SIG"], en: ["MicroStation", "Automation", "GIS"], it: ["MicroStation", "Automazione", "GIS"] },
        images: [
          media(p("lidar-classification", "classification-process.png"), { fr: "Classification dans MicroStation", en: "Classification in MicroStation", it: "Classificazione in MicroStation" }, { fr: "Classification dans MicroStation", en: "Classification in MicroStation", it: "Classificazione in MicroStation" }),
        ],
      },
      {
        title: { fr: "Résultats et usages", en: "Results and uses", it: "Risultati e utilizzi" },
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
          it: [
            "Segmentazione precisa delle entità per la cartografia e l'analisi 3D",
            "Integrazione GIS per l'analisi territoriale e gli studi urbani",
            "Un dataset strutturato per la modellazione 3D e le applicazioni smart city",
          ],
        },
        images: [
          media(p("lidar-classification", "geospatial-analysis.png"), { fr: "Analyse géospatiale des données classifiées", en: "Geospatial analysis of classified data", it: "Analisi geospaziale dei dati classificati" }, { fr: "Analyse géospatiale", en: "Geospatial analysis", it: "Analisi geospaziale" }),
          media(p("lidar-classification", "3d-integration.png"), { fr: "Intégration 3D du nuage classifié", en: "3D integration of the classified cloud", it: "Integrazione 3D della nuvola classificata" }, { fr: "Intégration 3D", en: "3D integration", it: "Integrazione 3D" }),
        ],
      },
    ],
    tags: ["LiDAR", "MicroStation", "GIS"],
  },
  {
    id: "power-network-infrastructure",
    service: "cartography",
    slug: { fr: "infrastructure-reseau-electrique", en: "power-network-infrastructure", it: "infrastruttura-rete-elettrica" },
    title: { fr: "Relevé des réseaux électriques BT/MT", en: "LV/MV power network survey", it: "Rilievo della rete elettrica BT/MT" },
    tagline: {
      fr: "Inventaire des lignes, poteaux et éclairage public à partir de nuages de points.",
      en: "Inventory of lines, poles and public lighting from point clouds.",
      it: "Censimento di linee, pali e illuminazione pubblica da nuvole di punti.",
    },
    summary: {
      fr: "Nous représentons les lignes électriques basse et moyenne tension pour faciliter la planification des interventions. L'observation du terrain se fait dans 3EYE et les nuages de points 3D permettent de modéliser chaque poteau et son environnement.",
      en: "We map low and medium voltage power lines to make intervention planning easier. Field observation is done in 3EYE, and 3D point clouds let us model each pole and its surroundings.",
      it: "Cartografiamo le linee elettriche di bassa e media tensione per facilitare la pianificazione degli interventi. L'osservazione sul campo avviene in 3EYE e le nuvole di punti 3D ci permettono di modellare ogni palo e il suo contesto.",
    },
    status: "completed",
    highlight: { value: { fr: "18 000+ km", en: "18,000+ km", it: "18.000+ km" }, label: { fr: "d'infrastructures gérées", en: "of infrastructure managed", it: "di infrastrutture gestite" } },
    facts: [
      { label: { fr: "Réseaux", en: "Networks", it: "Reti" }, value: { fr: "BT / MT", en: "LV / MV", it: "BT / MT" } },
      { label: { fr: "Observation", en: "Observation", it: "Osservazione" }, value: "3EYE" },
      { label: { fr: "Infrastructures", en: "Infrastructure", it: "Infrastrutture" }, value: { fr: "18 000+ km", en: "18,000+ km", it: "18.000+ km" }, note: { fr: "conçues et gérées, tous projets", en: "designed and managed, all projects", it: "progettate e gestite, tutti i progetti" } },
    ],
    cover: media(p("power-network-infrastructure", "cover.png"), { fr: "Cartographie d'un réseau électrique", en: "Power network map", it: "Mappa della rete elettrica" }),
    gallery: [
      media(p("power-network-infrastructure", "network-visualization.png"), { fr: "Lignes électriques BT/MT", en: "LV/MV power lines", it: "Linee elettriche BT/MT" }, { fr: "Visualisation du réseau", en: "Network visualization", it: "Visualizzazione della rete" }),
      media(p("power-network-infrastructure", "field-observation-3eye.png"), { fr: "Observation du terrain dans 3EYE", en: "Field observation in 3EYE", it: "Osservazione sul campo in 3EYE" }, { fr: "Observation terrain · 3EYE", en: "Field observation · 3EYE", it: "Osservazione sul campo · 3EYE" }),
      media(p("power-network-infrastructure", "point-cloud.png"), { fr: "Nuage de points d'une rue", en: "Street point cloud", it: "Nuvola di punti stradale" }, { fr: "Nuage de points", en: "Point cloud", it: "Nuvola di punti" }),
      media(p("power-network-infrastructure", "lighting-pole.png"), { fr: "Poteau électrique avec éclairage public", en: "Power pole with public lighting", it: "Palo elettrico con illuminazione pubblica" }, { fr: "Poteau avec éclairage public", en: "Pole with public lighting", it: "Palo con illuminazione pubblica" }),
    ],
    sections: [],
    tags: ["LV/MV", "3EYE", "Point cloud"],
  },
  {
    id: "aree-grigie-quality-check",
    service: "cartography",
    slug: { fr: "controle-qualite-aree-grigie-lombardie", en: "aree-grigie-lombardy-quality-check", it: "controllo-qualita-aree-grigie-lombardia" },
    title: { fr: "Contrôle qualité Aree Grigie, Lombardie", en: "Aree Grigie quality check, Lombardy", it: "Controllo qualità Aree Grigie, Lombardia" },
    tagline: {
      fr: "Correction géométrique de shapefiles sur 89 communes.",
      en: "Geometric correction of shapefiles across 89 municipalities.",
      it: "Correzione geometrica di shapefile in 89 comuni.",
    },
    summary: {
      fr: "Dans le cadre du projet Aree Grigie Lombardia, nous avons corrigé la géométrie des shapefiles pour améliorer leur qualité spatiale et la fiabilité des données. Le travail a couvert 89 communes de la région.",
      en: "For the Aree Grigie Lombardia project, we corrected shapefile geometry to improve spatial quality and data reliability. The work covered 89 municipalities in the region.",
      it: "Per il progetto Aree Grigie Lombardia abbiamo corretto la geometria degli shapefile per migliorare la qualità spaziale e l'affidabilità dei dati. Il lavoro ha riguardato 89 comuni della regione.",
    },
    location: { fr: "Lombardie, Italie", en: "Lombardy, Italy", it: "Lombardia, Italia" },
    status: "completed",
    featured: true,
    highlight: { value: "89", label: { fr: "communes corrigées", en: "municipalities corrected", it: "comuni corretti" } },
    facts: [
      { label: { fr: "Communes", en: "Municipalities", it: "Comuni" }, value: "89" },
      { label: { fr: "Format", en: "Format", it: "Formato" }, value: "Shapefile" },
      { label: { fr: "Région", en: "Region", it: "Regione" }, value: { fr: "Lombardie", en: "Lombardy", it: "Lombardia" } },
    ],
    cover: media(p("aree-grigie-quality-check", "cover.png"), { fr: "Contrôle qualité cartographique", en: "Mapping quality check", it: "Controllo qualità cartografico" }),
    gallery: [
      media(p("aree-grigie-quality-check", "gallarate.png"), { fr: "Commune de Gallarate", en: "Municipality of Gallarate", it: "Comune di Gallarate" }, { fr: "Gallarate", en: "Gallarate", it: "Gallarate" }),
      media(p("aree-grigie-quality-check", "villanterio.png"), { fr: "Commune de Villanterio", en: "Municipality of Villanterio", it: "Comune di Villanterio" }, { fr: "Villanterio", en: "Villanterio", it: "Villanterio" }),
    ],
    comparison: {
      title: { fr: "Deux communes du projet", en: "Two municipalities from the project", it: "Due comuni del progetto" },
      description: {
        fr: "Volumes contrôlés à Gallarate et Villanterio.",
        en: "Volumes checked in Gallarate and Villanterio.",
        it: "Volumi verificati a Gallarate e Villanterio.",
      },
      entities: [
        { id: "gallarate", name: "Gallarate" },
        { id: "villanterio", name: "Villanterio" },
      ],
      metrics: [
        { label: { fr: "Superficie", en: "Area", it: "Superficie" }, unit: { fr: "ha", en: "ha", it: "ha" }, values: [2100, 1474] },
        { label: { fr: "Poteaux", en: "Poles", it: "Pali" }, unit: { fr: "poteaux", en: "poles", it: "pali" }, values: [6689, 854] },
        { label: { fr: "Bâtiments", en: "Buildings", it: "Edifici" }, unit: { fr: "bâtiments", en: "buildings", it: "edifici" }, values: [10449, 1645] },
        { label: { fr: "Réseau routier", en: "Road network", it: "Rete stradale" }, unit: { fr: "km", en: "km", it: "km" }, values: [341, 88] },
      ],
    },
    sections: [],
    tags: ["QA", "Shapefile", "Lombardy"],
  },
  {
    id: "las-ppg-digitization",
    service: "cartography",
    slug: { fr: "digitalisation-las-ppg", en: "las-ppg-digitization", it: "digitalizzazione-las-ppg" },
    title: { fr: "Digitalisation LAS et PPG", en: "LAS and PPG digitization", it: "Digitalizzazione LAS e PPG" },
    tagline: {
      fr: "Numérisation des réseaux LAS, des zones PPG et du bâti pour 69 communes.",
      en: "Digitization of LAS networks, PPG areas and buildings for 69 municipalities.",
      it: "Digitalizzazione di reti LAS, aree PPG ed edifici per 69 comuni.",
    },
    summary: {
      fr: "Nous avons numérisé et intégré les données géospatiales de 69 communes : réseaux LAS, zones PPG et bâti associé. Les couches produites sont prêtes pour l'intégration SIG.",
      en: "We digitized and integrated geospatial data for 69 municipalities: LAS networks, PPG areas and related buildings. The resulting layers are ready for GIS integration.",
      it: "Abbiamo digitalizzato e integrato dati geospaziali per 69 comuni: reti LAS, aree PPG ed edifici collegati. I livelli prodotti sono pronti per l'integrazione GIS.",
    },
    location: GREECE,
    status: "completed",
    featured: true,
    highlight: { value: "69", label: { fr: "communes digitalisées", en: "municipalities digitized", it: "comuni digitalizzati" } },
    facts: [
      { label: { fr: "Communes", en: "Municipalities", it: "Comuni" }, value: "69" },
      { label: { fr: "LAS digitalisé", en: "LAS digitized", it: "LAS digitalizzate" }, value: { fr: "18 000+ km", en: "18,000+ km", it: "18.000+ km" }, note: { fr: "tous projets", en: "all projects", it: "tutti i progetti" } },
      { label: { fr: "Bâtiments", en: "Buildings", it: "Edifici" }, value: { fr: "300 000+", en: "300,000+", it: "300.000+" }, note: { fr: "tous projets", en: "all projects", it: "tutti i progetti" } },
    ],
    cover: media(p("las-ppg-digitization", "cover.png"), { fr: "Digitalisation des réseaux LAS et des zones PPG", en: "Digitization of LAS networks and PPG areas", it: "Digitalizzazione di reti LAS e aree PPG" }),
    gallery: [
      media(p("las-ppg-digitization", "veroia.png"), { fr: "Commune de Veroia", en: "Municipality of Veroia", it: "Comune di Veroia" }, { fr: "Veroia", en: "Veroia", it: "Veroia" }),
      media(p("las-ppg-digitization", "ampelokipoi.png"), { fr: "Commune d'Ampelokipoi", en: "Municipality of Ampelokipoi", it: "Comune di Ampelokipoi" }, { fr: "Ampelokipoi", en: "Ampelokipoi", it: "Ampelokipoi" }),
    ],
    comparison: {
      title: { fr: "Deux communes du projet", en: "Two municipalities from the project", it: "Due comuni del progetto" },
      description: {
        fr: "Volumes digitalisés à Veroia et Ampelokipoi.",
        en: "Volumes digitized in Veroia and Ampelokipoi.",
        it: "Volumi digitalizzati a Veroia e Ampelokipoi.",
      },
      entities: [
        { id: "veroia", name: "Veroia" },
        { id: "ampelokipoi", name: "Ampelokipoi" },
      ],
      metrics: [
        { label: { fr: "Réseau LAS", en: "LAS network", it: "Rete LAS" }, unit: { fr: "km", en: "km", it: "km" }, values: [194, 180] },
        { label: { fr: "Zones PPG", en: "PPG areas", it: "Aree PPG" }, unit: { fr: "ha", en: "ha", it: "ha" }, values: [252.2, 304.05] },
        { label: { fr: "Bâtiments", en: "Buildings", it: "Edifici" }, unit: { fr: "bâtiments", en: "buildings", it: "edifici" }, values: [11662, 6996] },
      ],
    },
    sections: [],
    tags: ["LAS", "PPG", "GIS"],
  },
  {
    id: "stereoscopic-3d-restitution",
    service: "cartography",
    slug: { fr: "cartographie-restitution-stereoscopique-3d", en: "stereoscopic-3d-mapping", it: "cartografia-restituzione-stereoscopica-3d" },
    title: { fr: "Cartographie et restitution stéréoscopique 3D", en: "Mapping and stereoscopic 3D restitution", it: "Cartografia e restituzione stereoscopica 3D" },
    tagline: {
      fr: "Restitution en 3D à partir de couples d'images, structurée dans une base géospatiale QGIS.",
      en: "3D restitution from image pairs, structured in a QGIS geospatial database.",
      it: "Restituzione 3D da coppie di immagini, strutturata in un database geospaziale QGIS.",
    },
    summary: {
      fr: "Une fois le modèle 3D produit, nous restituons les livrables : rendus photoréalistes, orthophotos, coupes et intégration dans les environnements SIG et BIM. Les données sont ensuite structurées dans une base géospatiale sous QGIS pour l'analyse, la gestion et l'aide à la décision.",
      en: "Once the 3D model is produced, we restitute the deliverables: photorealistic renders, orthophotos, sections and integration into GIS and BIM environments. The data is then structured in a QGIS geospatial database for analysis, management and decision-making.",
      it: "Una volta prodotto il modello 3D, restituiamo gli elaborati: render fotorealistici, ortofoto, sezioni e integrazione negli ambienti GIS e BIM. I dati vengono poi strutturati in un database geospaziale QGIS per l'analisi, la gestione e il supporto alle decisioni.",
    },
    status: "completed",
    highlight: { value: { fr: "300 000+ ha", en: "300,000+ ha", it: "300.000+ ha" }, label: { fr: "en restitution stéréoscopique", en: "of stereoscopic restitution", it: "di restituzione stereoscopica" } },
    facts: [
      { label: { fr: "Restitution stéréoscopique", en: "Stereoscopic restitution", it: "Restituzione stereoscopica" }, value: { fr: "300 000+ ha", en: "300,000+ ha", it: "300.000+ ha" }, note: { fr: "tous projets", en: "all projects", it: "tutti i progetti" } },
      { label: { fr: "Cartographie", en: "Mapping", it: "Cartografia" }, value: { fr: "500 000+ ha", en: "500,000+ ha", it: "500.000+ ha" }, note: { fr: "tous projets", en: "all projects", it: "tutti i progetti" } },
      { label: { fr: "Base de données", en: "Database", it: "Database" }, value: "QGIS" },
    ],
    cover: media(p("stereoscopic-3d-restitution", "cover.jpg"), { fr: "Poste de restitution stéréoscopique avec lunettes 3D", en: "Stereoscopic restitution workstation with 3D glasses", it: "Postazione di restituzione stereoscopica con occhiali 3D" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Livrables", en: "Deliverables", it: "Elaborati" },
        kind: "list",
        items: {
          fr: [
            "Rendus photoréalistes",
            "Orthophotos",
            "Coupes",
            "Intégration dans les environnements SIG et BIM",
            "Base de données géospatiale QGIS",
          ],
          en: [
            "Photorealistic renders",
            "Orthophotos",
            "Sections",
            "Integration into GIS and BIM environments",
            "QGIS geospatial database",
          ],
          it: [
            "Render fotorealistici",
            "Ortofoto",
            "Sezioni",
            "Integrazione negli ambienti GIS e BIM",
            "Database geospaziale QGIS",
          ],
        },
      },
    ],
    tags: ["Stereoscopy", "QGIS", "Orthophoto"],
  },

  /* ─────────────────────────────── BIM ─────────────────────────────── */
  {
    id: "rasori-building-conversion",
    areaM2: 21000,
    service: "bim",
    slug: { fr: "reconversion-batiment-rasori", en: "rasori-building-conversion", it: "riconversione-edificio-rasori" },
    title: { fr: "Reconversion du bâtiment Rasori", en: "Rasori building conversion", it: "Riconversione dell'edificio Rasori" },
    tagline: {
      fr: "Transformation d'un bâtiment en espace éducatif moderne, modélisée en BIM.",
      en: "Turning a building into a modern educational space, modeled in BIM.",
      it: "Trasformazione di un edificio in uno spazio didattico moderno, modellato in BIM.",
    },
    summary: {
      fr: "Reconversion complète du bâtiment Rasori en espace éducatif : modélisation architecture, structure et MEP, coordination entre disciplines et optimisation des espaces pédagogiques.",
      en: "Full conversion of the Rasori building into an educational space: architecture, structure and MEP modeling, coordination between disciplines and optimization of teaching spaces.",
      it: "Riconversione completa dell'edificio Rasori in uno spazio didattico: modellazione architettonica, strutturale e impiantistica (MEP), coordinamento tra le discipline e ottimizzazione degli spazi per la didattica.",
    },
    location: ITALY,
    status: "completed",
    featured: true,
    highlight: { value: { fr: "21 000 m²", en: "21,000 m²", it: "21.000 m²" }, label: { fr: "en 4 semaines", en: "in 4 weeks", it: "in 4 settimane" } },
    facts: [
      { label: { fr: "Surface", en: "Floor area", it: "Superficie" }, value: { fr: "21 000 m²", en: "21,000 m²", it: "21.000 m²" }, note: { fr: "Sous-sol, RDC et 2 étages", en: "Basement, ground floor and 2 floors", it: "Seminterrato, piano terra e 2 piani" } },
      { label: { fr: "Durée", en: "Duration", it: "Durata" }, value: { fr: "4 semaines", en: "4 weeks", it: "4 settimane" } },
      { label: { fr: "Mission", en: "Scope", it: "Ambito" }, value: { fr: "Architecture, structure, MEP", en: "Architecture, structure, MEP", it: "Architettura, strutture, MEP" } },
      { label: { fr: "Livrables", en: "Deliverables", it: "Elaborati" }, value: "IFC · LOD 300–400", note: { fr: "Détection de collisions et documentation", en: "Clash detection and documentation", it: "Rilevamento delle interferenze e documentazione" } },
    ],
    cover: media(p("rasori-building-conversion", "cover.png"), { fr: "Vue 3D du modèle BIM du bâtiment Rasori", en: "3D view of the Rasori building BIM model", it: "Vista 3D del modello BIM dell'edificio Rasori" }),
    gallery: [
      media(p("rasori-building-conversion", "facade.png"), { fr: "Façade et aménagements extérieurs du bâtiment Rasori", en: "Rasori building façade and outdoor spaces", it: "Facciata e spazi esterni dell'edificio Rasori" }, { fr: "Façade et aménagements", en: "Façade and outdoor spaces", it: "Facciata e spazi esterni" }),
      media(p("rasori-building-conversion", "floor-plan.png"), { fr: "Plan intérieur modélisé du bâtiment Rasori", en: "Modeled floor plan of the Rasori building", it: "Pianta modellata dell'edificio Rasori" }, { fr: "Plan intérieur", en: "Floor plan", it: "Pianta" }),
    ],
    sections: [
      {
        title: { fr: "Réalisations", en: "Outcomes", it: "Risultati" },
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
          it: [
            "Spazi didattici e comuni ottimizzati",
            "Interferenze tecniche individuate e risolte in fase di progetto",
            "Schede di gestione per il facility management (as-built)",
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
    slug: { fr: "rehabilitation-site-historique-crespi", en: "crespi-heritage-site-rehabilitation", it: "riqualificazione-sito-storico-crespi" },
    title: { fr: "Réhabilitation du site historique Crespi", en: "Crespi heritage site rehabilitation", it: "Riqualificazione del sito storico di Crespi" },
    tagline: {
      fr: "Sauvegarde numérique d'un site historique avant sa réhabilitation.",
      en: "Digital preservation of a historic site ahead of its rehabilitation.",
      it: "Conservazione digitale di un sito storico in vista della sua riqualificazione.",
    },
    summary: {
      fr: "Capture, documentation et conservation numérique du site Crespi : relevés 3D, maquette BIM as-built et documentation pour la réhabilitation et un futur usage éducatif.",
      en: "Capture, documentation and digital preservation of the Crespi site: 3D surveys, an as-built BIM model and documentation for rehabilitation and future educational use.",
      it: "Acquisizione, documentazione e conservazione digitale del sito di Crespi: rilievi 3D, un modello BIM as-built e la documentazione per la riqualificazione e il futuro uso didattico.",
    },
    location: ITALY,
    status: "completed",
    featured: true,
    highlight: { value: { fr: "19 000 m²", en: "19,000 m²", it: "19.000 m²" }, label: { fr: "en 4 semaines", en: "in 4 weeks", it: "in 4 settimane" } },
    facts: [
      { label: { fr: "Surface", en: "Floor area", it: "Superficie" }, value: { fr: "19 000 m²", en: "19,000 m²", it: "19.000 m²" }, note: { fr: "2 sous-sols, RDC et 2 étages", en: "2 basements, ground floor and 2 floors", it: "2 seminterrati, piano terra e 2 piani" } },
      { label: { fr: "Durée", en: "Duration", it: "Durata" }, value: { fr: "4 semaines", en: "4 weeks", it: "4 settimane" } },
      { label: { fr: "Méthodes", en: "Methods", it: "Metodi" }, value: { fr: "Laser scan et photogrammétrie", en: "Laser scan and photogrammetry", it: "Laser scanner e fotogrammetria" }, note: { fr: "IFC, nuage de points, orthophotos", en: "IFC, point cloud, orthophotos", it: "IFC, nuvola di punti, ortofoto" } },
      { label: { fr: "Usage final", en: "Final use", it: "Destinazione finale" }, value: { fr: "Musée, salles pédagogiques, ateliers", en: "Museum, classrooms, workshops", it: "Museo, aule, laboratori" } },
    ],
    cover: media(p("crespi-heritage-site", "cover.png"), { fr: "Relevé d'ensemble du site Crespi", en: "Overall survey of the Crespi site", it: "Rilievo complessivo del sito di Crespi" }),
    gallery: [
      media(p("crespi-heritage-site", "architectural-details.png"), { fr: "Détail architectural du site Crespi", en: "Architectural detail of the Crespi site", it: "Dettaglio architettonico del sito di Crespi" }, { fr: "Détails architecturaux", en: "Architectural details", it: "Dettagli architettonici" }),
    ],
    sections: [
      {
        title: { fr: "Caractéristiques", en: "Scope", it: "Ambito" },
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
          it: [
            "Rilievo topografico e nuvola di punti ad alta risoluzione",
            "Modellazione BIM per conservazione, diagnosi e restauro",
            "Elaborati strutturati per la gestione del patrimonio nel lungo periodo",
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
    slug: { fr: "batiment-administratif-enav", en: "enav-administrative-building", it: "edificio-amministrativo-enav" },
    title: { fr: "Bâtiment administratif ENAV", en: "ENAV administrative building", it: "Edificio amministrativo ENAV" },
    tagline: {
      fr: "Transformation BIM d'un bâtiment stratégique du contrôle aérien italien.",
      en: "BIM transformation of a strategic building for Italian air traffic control.",
      it: "Trasformazione BIM di un edificio strategico per il controllo del traffico aereo italiano.",
    },
    summary: {
      fr: "Pour ENAV, gestionnaire du trafic aérien italien, nous avons mené la transformation numérique d'un bâtiment administratif : relevés, modélisation, coordination d'exécution et livrables BIM.",
      en: "For ENAV, the Italian air navigation service provider, we delivered the digital transformation of an administrative building: surveys, modeling, construction coordination and BIM deliverables.",
      it: "Per ENAV, il fornitore italiano dei servizi di navigazione aerea, abbiamo realizzato la trasformazione digitale di un edificio amministrativo: rilievi, modellazione, coordinamento di cantiere ed elaborati BIM.",
    },
    location: ITALY,
    client: "ENAV",
    status: "completed",
    highlight: { value: { fr: "13 000 m²", en: "13,000 m²", it: "13.000 m²" }, label: { fr: "en 2 semaines", en: "in 2 weeks", it: "in 2 settimane" } },
    facts: [
      { label: { fr: "Client", en: "Client", it: "Cliente" }, value: "ENAV", note: { fr: "Ente Nazionale per l'Assistenza al Volo", en: "Ente Nazionale per l'Assistenza al Volo", it: "Ente Nazionale per l'Assistenza al Volo" } },
      { label: { fr: "Surface", en: "Floor area", it: "Superficie" }, value: { fr: "13 000 m²", en: "13,000 m²", it: "13.000 m²" }, note: { fr: "Répartis sur 4 sections", en: "Across 4 sections", it: "Su 4 sezioni" } },
      { label: { fr: "Durée", en: "Duration", it: "Durata" }, value: { fr: "2 semaines", en: "2 weeks", it: "2 settimane" } },
      { label: { fr: "Livrables", en: "Deliverables", it: "Elaborati" }, value: "IFC · LOD 300–400", note: { fr: "Coordination multi-discipline", en: "Multi-discipline coordination", it: "Coordinamento multidisciplinare" } },
    ],
    cover: media(p("enav-administrative-building", "cover.png"), { fr: "Vue principale du bâtiment ENAV", en: "Main view of the ENAV building", it: "Vista principale dell'edificio ENAV" }),
    gallery: [
      media(p("enav-administrative-building", "exterior-perspective.png"), { fr: "Perspective extérieure du bâtiment", en: "Exterior perspective of the building", it: "Prospettiva esterna dell'edificio" }, { fr: "Perspective extérieure", en: "Exterior perspective", it: "Prospettiva esterna" }),
    ],
    sections: [
      {
        title: { fr: "Caractéristiques", en: "Scope", it: "Ambito" },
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
          it: [
            "Rilievo con laser scanner e fotogrammetria",
            "Modellazione architettonica e strutturale",
            "Gestione delle interferenze e report di clash detection",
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
    slug: { fr: "maquette-structure-as-built", en: "structural-as-built-model", it: "modello-strutturale-as-built" },
    title: { fr: "Maquette structure as-built", en: "Structural as-built model", it: "Modello strutturale as-built" },
    tagline: {
      fr: "Modèle as-built LOD 500 issu d'un nuage de points, pour une étude de renforcement.",
      en: "LOD 500 as-built model from a point cloud, for a reinforcement study.",
      it: "Modello as-built in LOD 500 da nuvola di punti, per uno studio di rinforzo.",
    },
    summary: {
      fr: "Nous avons produit le modèle as-built d'un bâtiment complet à partir d'un nuage de points. La maquette sert de base à l'étude et à la préparation des renforcements structurels.",
      en: "We produced the as-built model of a full building from a point cloud. The model is the basis for studying and preparing structural reinforcements.",
      it: "Abbiamo realizzato il modello as-built di un intero edificio a partire da una nuvola di punti. Il modello è la base per studiare e preparare gli interventi di rinforzo strutturale.",
    },
    status: "completed",
    highlight: { value: { fr: "8 000 m²", en: "8,000 m²", it: "8.000 m²" }, label: { fr: "en 2 semaines", en: "in 2 weeks", it: "in 2 settimane" } },
    facts: [
      { label: { fr: "Surface", en: "Floor area", it: "Superficie" }, value: { fr: "8 000 m²", en: "8,000 m²", it: "8.000 m²" }, note: { fr: "Bâtiment complet", en: "Full building", it: "Edificio intero" } },
      { label: { fr: "Durée", en: "Duration", it: "Durata" }, value: { fr: "2 semaines", en: "2 weeks", it: "2 settimane" } },
      { label: { fr: "Niveau de détail", en: "Level of detail", it: "Livello di dettaglio" }, value: "LOD 500", note: { fr: "Depuis nuage de points", en: "From point cloud", it: "Da nuvola di punti" } },
      { label: { fr: "Objectif", en: "Purpose", it: "Finalità" }, value: { fr: "Étude de renforcement", en: "Reinforcement study", it: "Studio di rinforzo" } },
    ],
    cover: media(p("structural-as-built-model", "cover.png"), { fr: "Maquette structurelle as-built", en: "Structural as-built model", it: "Modello strutturale as-built" }),
    gallery: [
      media(p("structural-as-built-model", "point-cloud-structure.png"), { fr: "Structure modélisée depuis le nuage de points", en: "Structure modeled from the point cloud", it: "Struttura modellata dalla nuvola di punti" }, { fr: "Structure issue du nuage de points", en: "Structure from the point cloud", it: "Struttura dalla nuvola di punti" }),
      media(p("structural-as-built-model", "reinforcement-preparation.png"), { fr: "Préparation de la maquette pour l'étude de renforcement", en: "Model prepared for the reinforcement study", it: "Modello preparato per lo studio di rinforzo" }, { fr: "Préparation du renforcement", en: "Reinforcement preparation", it: "Preparazione del rinforzo" }),
    ],
    sections: [
      {
        title: { fr: "Réalisations", en: "Outcomes", it: "Risultati" },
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
          it: [
            "Scan to BIM con precisione millimetrica",
            "Modello as-built in LOD 500",
            "Una base di lavoro per lo studio di rinforzo strutturale",
          ],
        },
      },
    ],
    tags: ["Scan to BIM", "LOD 500", "Structure"],
  },
  {
    id: "bridge-scan-to-bim",
    service: "bim",
    slug: { fr: "scan-to-bim-pont", en: "bridge-scan-to-bim", it: "scan-to-bim-ponte" },
    title: { fr: "Scan to BIM d'un pont", en: "Bridge scan to BIM", it: "Scan to BIM di un ponte" },
    tagline: {
      fr: "D'un nuage de points laser à une maquette LOD 400 et des plans DWG géoréférencés.",
      en: "From a laser point cloud to a LOD 400 model and georeferenced DWG drawings.",
      it: "Da una nuvola di punti laser a un modello LOD 400 e a tavole DWG georeferenziate.",
    },
    summary: {
      fr: "À partir du scan laser fourni par le client, nous avons construit la maquette BIM paramétrique d'un pont : tablier, piles, culées et éléments structurels. La maquette reflète l'ouvrage tel qu'il est, écarts par rapport au projet nominal compris, et tous les plans 2D en sont extraits dans les coordonnées réelles du site.",
      en: "From the laser scan supplied by the client, we built the parametric BIM model of a bridge: deck, piers, abutments and structural elements. The model reflects the structure as it stands, including deviations from the nominal design, and every 2D drawing is extracted from it in the site's real coordinates.",
      it: "Dalla scansione laser fornita dal cliente abbiamo costruito il modello BIM parametrico di un ponte: impalcato, pile, spalle ed elementi strutturali. Il modello riproduce la struttura così com'è, comprese le deviazioni dal progetto nominale, e ogni tavola 2D ne viene estratta nelle coordinate reali del sito.",
    },
    status: "completed",
    highlight: { value: "LOD 400", label: { fr: "ouvrage d'art", en: "bridge structure", it: "struttura del ponte" } },
    facts: [
      { label: { fr: "Ouvrage", en: "Structure", it: "Struttura" }, value: { fr: "Pont", en: "Bridge", it: "Ponte" }, note: { fr: "Tablier, piles, culées", en: "Deck, piers, abutments", it: "Impalcato, pile, spalle" } },
      { label: { fr: "Données d'entrée", en: "Input data", it: "Dati di partenza" }, value: { fr: "Scan laser", en: "Laser scan", it: "Scansione laser" }, note: { fr: "Fourni par le client", en: "Supplied by the client", it: "Fornita dal cliente" } },
      { label: { fr: "Niveau de détail", en: "Level of detail", it: "Livello di dettaglio" }, value: "LOD 400" },
      { label: { fr: "Livrables", en: "Deliverables", it: "Elaborati" }, value: { fr: "Maquette BIM, plans DWG", en: "BIM model, DWG drawings", it: "Modello BIM, tavole DWG" }, note: { fr: "Géoréférencés", en: "Georeferenced", it: "Georeferenziati" } },
    ],
    cover: media(p("bridge-scan-to-bim", "cover.jpg"), { fr: "Maquette BIM d'un pont courbe au LOD 400", en: "LOD 400 BIM model of a curved bridge", it: "Modello BIM LOD 400 di un ponte in curva" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Données de scan laser", en: "Laser scan data", it: "Dati della scansione laser" },
        body: {
          fr: "Le scan laser fourni par le client capture toute la géométrie du pont : tablier, piles, culées et éléments structurels.",
          en: "The laser scan supplied by the client captures the full geometry of the bridge: deck, piers, abutments and structural elements.",
          it: "La scansione laser fornita dal cliente acquisisce l'intera geometria del ponte: impalcato, pile, spalle ed elementi strutturali.",
        },
        images: [media(p("bridge-scan-to-bim", "laser-scan.jpg"), { fr: "Nuage de points laser de l'ensemble du pont", en: "Laser point cloud of the whole bridge", it: "Nuvola di punti laser dell'intero ponte" }, { fr: "Nuage de points du pont", en: "Bridge point cloud", it: "Nuvola di punti del ponte" })],
      },
      {
        title: { fr: "Coupes dans le nuage de points", en: "Sections through the point cloud", it: "Sezioni nella nuvola di punti" },
        body: {
          fr: "Avant de modéliser, nous coupons le nuage de points pour analyser les épaisseurs structurelles, la géométrie et l'alignement.",
          en: "Before modeling, we cut sections through the point cloud to analyze structural depths, geometry and alignment.",
          it: "Prima della modellazione tracciamo sezioni nella nuvola di punti per analizzare altezze strutturali, geometria e allineamento.",
        },
        images: [media(p("bridge-scan-to-bim", "section-cuts.jpg"), { fr: "Coupes d'une pile et d'une travée dans le nuage de points", en: "Sections of a pier and a span in the point cloud", it: "Sezioni di una pila e di una campata nella nuvola di punti" }, { fr: "Coupes d'analyse", en: "Analysis sections", it: "Sezioni di analisi" })],
      },
      {
        title: { fr: "Maquette paramétrique", en: "Parametric model", it: "Modello parametrico" },
        body: {
          fr: "La maquette est construite directement sur les données de scan. Elle reproduit fidèlement la géométrie et les relations spatiales de l'ouvrage existant, y compris ses écarts par rapport aux hypothèses du projet nominal.",
          en: "The model is built directly on the scan data. It faithfully reproduces the geometry and spatial relationships of the existing structure, including its deviations from the nominal design assumptions.",
          it: "Il modello è costruito direttamente sui dati della scansione. Riproduce fedelmente la geometria e le relazioni spaziali della struttura esistente, comprese le deviazioni dalle ipotesi del progetto nominale.",
        },
        images: [media(p("bridge-scan-to-bim", "model-over-scan.jpg"), { fr: "Maquette BIM superposée au nuage de points", en: "BIM model overlaid on the point cloud", it: "Modello BIM sovrapposto alla nuvola di punti" }, { fr: "Maquette sur le nuage", en: "Model on the cloud", it: "Modello sulla nuvola" })],
      },
      {
        title: { fr: "Modélisation au LOD 400", en: "Modeled at LOD 400", it: "Modellato in LOD 400" },
        body: {
          fr: "Dalles du tablier, poutres principales, éléments de la sous-structure et interfaces critiques sont modélisés au niveau de développement convenu, LOD 400, avec une géométrie et une position exactes.",
          en: "Deck slabs, main girders, substructure elements and critical interfaces are modeled at the agreed level of development, LOD 400, with accurate geometry and position.",
          it: "Solette dell'impalcato, travi principali, elementi della sottostruttura e interfacce critiche sono modellati al livello di sviluppo concordato, LOD 400, con geometria e posizione accurate.",
        },
        images: [media(p("bridge-scan-to-bim", "lod400-model.jpg"), { fr: "Travée du pont modélisée au LOD 400", en: "Bridge span modeled at LOD 400", it: "Campata del ponte modellata in LOD 400" }, { fr: "Maquette LOD 400", en: "LOD 400 model", it: "Modello LOD 400" })],
      },
      {
        title: { fr: "Plans et coupes 2D", en: "2D plans and sections", it: "Piante e sezioni 2D" },
        body: {
          fr: "Plans et coupes sont générés directement depuis la maquette coordonnée, ce qui garantit une cohérence dimensionnelle complète.",
          en: "Plans and sections are generated directly from the coordinated model, which keeps every dimension consistent.",
          it: "Piante e sezioni sono generate direttamente dal modello coordinato, che mantiene coerenti tutte le quote.",
        },
        images: [
          media(p("bridge-scan-to-bim", "plan-structure.jpg"), { fr: "Vue en plan de la structure du pont", en: "Plan view of the bridge structure", it: "Pianta della struttura del ponte" }, { fr: "Vue en plan", en: "Plan view", it: "Pianta" }),
          media(p("bridge-scan-to-bim", "cross-section.jpg"), { fr: "Coupe transversale de la travée 3 avec le pont adjacent", en: "Cross-section of span 3 with the adjacent bridge", it: "Sezione trasversale della campata 3 con il ponte adiacente" }, { fr: "Coupe de la travée 3", en: "Span 3 section", it: "Sezione della campata 3" }),
        ],
      },
      {
        title: { fr: "Livrables DWG", en: "DWG deliverables", it: "Elaborati DWG" },
        body: {
          fr: "Les plans techniques sont livrés au format DWG, extraits de la maquette paramétrique : il n'y a aucun écart entre le modèle 3D et la documentation 2D.",
          en: "Technical drawings are delivered as DWG files extracted from the parametric model, so the 3D model and the 2D documentation never diverge.",
          it: "Le tavole tecniche sono consegnate come file DWG estratti dal modello parametrico, così il modello 3D e la documentazione 2D non divergono mai.",
        },
        images: [
          media(p("bridge-scan-to-bim", "dwg-sheet.jpg"), { fr: "Planche DWG avec profil en long et coupes successives", en: "DWG sheet with long profile and successive sections", it: "Tavola DWG con profilo longitudinale e sezioni successive" }, { fr: "Planche de coupes", en: "Section sheet", it: "Tavola delle sezioni" }),
          media(p("bridge-scan-to-bim", "dwg-sections.jpg"), { fr: "Coupes AA' et BB' de la travée 3 en DWG", en: "Span 3 sections AA' and BB' in DWG", it: "Sezioni AA' e BB' della campata 3 in DWG" }, { fr: "Coupes DWG", en: "DWG sections", it: "Sezioni DWG" }),
        ],
      },
      {
        title: { fr: "Coordonnées réelles", en: "Real-world coordinates", it: "Coordinate reali" },
        body: {
          fr: "La maquette et les DWG sont géoréférencés dans le système de coordonnées du site. Ils s'intègrent directement aux relevés, aux données SIG et aux études d'ingénierie, pour la coordination entre disciplines et la planification des infrastructures.",
          en: "The model and DWG files are georeferenced in the site coordinate system. They plug straight into survey, GIS and engineering datasets, supporting coordination between disciplines and infrastructure planning.",
          it: "Il modello e i file DWG sono georeferenziati nel sistema di coordinate del sito. Si integrano direttamente con i dati topografici, GIS e di ingegneria, a supporto del coordinamento tra discipline e della pianificazione delle infrastrutture.",
        },
        images: [media(p("bridge-scan-to-bim", "georeferenced.jpg"), { fr: "Plan du pont géoréférencé sur l'image aérienne", en: "Bridge drawing georeferenced over aerial imagery", it: "Disegno del ponte georeferenziato su immagini aeree" }, { fr: "Plan géoréférencé", en: "Georeferenced drawing", it: "Disegno georeferenziato" })],
      },
    ],
    tags: ["Scan to BIM", "LOD 400", "DWG", "Bridge"],
  },
  {
    id: "telecom-bim-lod500",
    service: "bim",
    slug: { fr: "maquettes-bim-telecom-lod500", en: "telecom-bim-models-lod500", it: "modelli-bim-telecom-lod500" },
    title: { fr: "2 500 maquettes BIM télécom au LOD 500", en: "2,500 telecom BIM models at LOD 500", it: "2.500 modelli BIM telecom in LOD 500" },
    tagline: {
      fr: "Une base patrimoniale fiable pour les infrastructures télécom d'INWIT.",
      en: "A reliable asset base for INWIT's telecom infrastructure.",
      it: "Un patrimonio affidabile per l'infrastruttura telecom di INWIT.",
    },
    summary: {
      fr: "En un an, nous avons modélisé plus de 2 500 sites télécom au LOD 500 pour INWIT : modèles as-built de l'existant, modèles des futures installations et reconstitution des sites sans documentation.",
      en: "In one year, we modeled over 2,500 telecom sites at LOD 500 for INWIT: as-built models of existing sites, models of future installations and reconstruction of sites with no documentation.",
      it: "In un anno abbiamo modellato oltre 2.500 siti telecom in LOD 500 per INWIT: modelli as-built di siti esistenti, modelli di future installazioni e ricostruzione di siti privi di documentazione.",
    },
    location: ITALY,
    client: "INWIT",
    status: "completed",
    featured: true,
    highlight: { value: { fr: "2 500", en: "2,500", it: "2.500" }, label: { fr: "maquettes en 1 an", en: "models in 1 year", it: "modelli in 1 anno" } },
    facts: [
      { label: { fr: "Client", en: "Client", it: "Cliente" }, value: "INWIT" },
      { label: { fr: "Maquettes", en: "Models", it: "Modelli" }, value: { fr: "2 500+", en: "2,500+", it: "2.500+" } },
      { label: { fr: "Durée", en: "Duration", it: "Durata" }, value: { fr: "1 an", en: "1 year", it: "1 anno" } },
      { label: { fr: "Niveau de détail", en: "Level of detail", it: "Livello di dettaglio" }, value: "LOD 500" },
    ],
    cover: media(p("telecom-bim-lod500", "cover.png"), { fr: "Maquette BIM d'un site télécom", en: "BIM model of a telecom site", it: "Modello BIM di un sito telecom" }),
    gallery: [
      media(p("telecom-bim-lod500", "lod500-model.png"), { fr: "Maquette BIM détaillée au LOD 500", en: "Detailed BIM model at LOD 500", it: "Modello BIM dettagliato in LOD 500" }, { fr: "Maquette LOD 500", en: "LOD 500 model", it: "Modello LOD 500" }),
      media(p("telecom-bim-lod500", "telecom-reconstruction.png"), { fr: "Reconstitution d'une infrastructure télécom", en: "Reconstruction of a telecom structure", it: "Ricostruzione di una struttura telecom" }, { fr: "Reconstitution d'infrastructure", en: "Infrastructure reconstruction", it: "Ricostruzione dell'infrastruttura" }),
      media(p("telecom-bim-lod500", "lattice-tower.jpg"), { fr: "Pylône treillis modélisé avec ses niveaux d'antennes", en: "Lattice tower modeled with its antenna levels", it: "Traliccio modellato con i suoi livelli di antenne" }, { fr: "Pylône treillis", en: "Lattice tower", it: "Traliccio" }),
      media(p("telecom-bim-lod500", "rooftop-antenna.jpg"), { fr: "Antenne télécom installée en toiture", en: "Rooftop telecom antenna", it: "Antenna telecom su tetto" }, { fr: "Antenne en toiture", en: "Rooftop antenna", it: "Antenna su tetto" }),
      media(p("telecom-bim-lod500", "monopole.jpg"), { fr: "Monopole télécom sur sa plateforme technique", en: "Telecom monopole on its equipment platform", it: "Palo monotubolare telecom sulla sua piattaforma apparati" }, { fr: "Monopole", en: "Monopole", it: "Palo monotubolare" }),
    ],
    sections: [
      {
        title: { fr: "Objectifs", en: "Objectives", it: "Obiettivi" },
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
          it: [
            "Documentare i siti esistenti con modelli as-built affidabili",
            "Modellare future installazioni ed estensioni della rete",
            "Ricostruire siti con documentazione mancante o incompleta",
          ],
        },
      },
      {
        title: { fr: "Résultats", en: "Results", it: "Risultati" },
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
          it: [
            "Una visione unica e coerente del patrimonio telecom",
            "Manutenzione preventiva e correttiva meglio pianificata",
            "Un coordinamento più fluido tra gli attori",
            "Una base per la futura espansione della rete",
          ],
        },
      },
    ],
    tags: ["INWIT", "LOD 500", "Telecom"],
  },
  {
    id: "mep-execution-model",
    service: "bim",
    slug: { fr: "maquette-execution-mep", en: "mep-execution-model", it: "modello-esecutivo-mep" },
    title: { fr: "Maquette d'exécution MEP", en: "MEP execution model", it: "Modello esecutivo MEP" },
    tagline: {
      fr: "Coordination des réseaux CVC, électricité et plomberie avant le chantier.",
      en: "Coordinating HVAC, electrical and plumbing before construction.",
      it: "Coordinamento di impianti HVAC, elettrici e idraulici prima della costruzione.",
    },
    summary: {
      fr: "Nous développons la maquette d'exécution de tous les systèmes techniques d'un bâtiment, avec les dimensions réelles des équipements, des réseaux et des réservations. Les conflits sont résolus dans la maquette, pas sur le chantier.",
      en: "We build the execution model of every technical system in a building, with the real dimensions of equipment, networks and openings. Clashes are solved in the model, not on site.",
      it: "Costruiamo il modello esecutivo di tutti gli impianti tecnici di un edificio, con le dimensioni reali di apparecchiature, reti e forometrie. Le interferenze si risolvono nel modello, non in cantiere.",
    },
    status: "ongoing",
    highlight: { value: "LOD 400", label: { fr: "projet en cours", en: "ongoing project", it: "progetto in corso" } },
    facts: [
      { label: { fr: "Disciplines", en: "Disciplines", it: "Discipline" }, value: { fr: "CVC, électricité, plomberie", en: "HVAC, electrical, plumbing", it: "HVAC, elettrico, idraulico" } },
      { label: { fr: "Niveau de détail", en: "Level of detail", it: "Livello di dettaglio" }, value: "LOD 400" },
      { label: { fr: "Statut", en: "Status", it: "Stato" }, value: { fr: "En cours", en: "Ongoing", it: "In corso" } },
    ],
    cover: media(p("mep-execution-model", "cover.png"), { fr: "Coordination des systèmes MEP", en: "MEP systems coordination", it: "Coordinamento degli impianti MEP" }),
    gallery: [
      media(p("mep-execution-model", "equipment-networks.png"), { fr: "Détail des équipements et réseaux MEP", en: "MEP equipment and network detail", it: "Dettaglio di apparecchiature e reti MEP" }, { fr: "Équipements et réseaux", en: "Equipment and networks", it: "Apparecchiature e reti" }),
      media(p("mep-execution-model", "coordination.png"), { fr: "Vue de coordination MEP", en: "MEP coordination view", it: "Vista di coordinamento MEP" }, { fr: "Coordination MEP", en: "MEP coordination", it: "Coordinamento MEP" }),
    ],
    sections: [
      {
        title: { fr: "Objectifs", en: "Objectives", it: "Obiettivi" },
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
          it: [
            "Coordinare le discipline impiantistiche (HVAC, elettrico, idraulico)",
            "Produrre un modello esecutivo coerente con i vincoli di cantiere",
            "Individuare conflitti e interferenze nel modello",
          ],
        },
      },
      {
        title: { fr: "Résultats attendus", en: "Expected results", it: "Risultati attesi" },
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
          it: [
            "Meno errori in fase di costruzione",
            "Fasi di installazione più brevi",
            "Tavole chiare per le squadre di cantiere",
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
    slug: { fr: "photogrammetrie-kavala", en: "kavala-photogrammetry", it: "fotogrammetria-kavala" },
    title: { fr: "Photogrammétrie de la commune de Kavala", en: "Photogrammetry of Kavala", it: "Fotogrammetria di Kavala" },
    tagline: {
      fr: "Nuage de points, modèle 3D texturé, MNS, MNT et orthomosaïque.",
      en: "Point cloud, textured 3D model, DSM, DTM and orthomosaic.",
      it: "Nuvola di punti, modello 3D texturizzato, DSM, DTM e ortomosaico.",
    },
    summary: {
      fr: "À partir de prises de vues aériennes, nous avons produit le jeu complet de données 3D de la commune de Kavala.",
      en: "From aerial imagery, we produced the complete 3D dataset of the municipality of Kavala.",
      it: "A partire da immagini aeree abbiamo prodotto il dataset 3D completo del comune di Kavala.",
    },
    location: GREECE,
    status: "completed",
    highlight: { value: "DSM · DTM", label: { fr: "et orthomosaïque", en: "and orthomosaic", it: "e ortomosaico" } },
    facts: [
      { label: { fr: "Commune", en: "Municipality", it: "Comune" }, value: "Kavala" },
      { label: { fr: "Livrables", en: "Deliverables", it: "Elaborati" }, value: { fr: "Nuage, 3D, MNS, MNT, ortho", en: "Cloud, 3D, DSM, DTM, ortho", it: "Nuvola, 3D, DSM, DTM, orto" } },
    ],
    cover: media(p("kavala-photogrammetry", "cover.png"), { fr: "Modèle photogrammétrique de Kavala", en: "Photogrammetric model of Kavala", it: "Modello fotogrammetrico di Kavala" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Livrables", en: "Deliverables", it: "Elaborati" },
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
          it: [
            "Nuvola di punti che cattura ogni dettaglio in 3D",
            "Modello 3D texturizzato per una visualizzazione immersiva",
            "DSM per le altezze (edifici, vegetazione) e DTM per il terreno nudo",
            "Ortomosaico georeferenziato ad alta risoluzione",
          ],
        },
      },
    ],
    tags: ["DSM", "DTM", "Orthomosaic"],
  },
  {
    id: "kerkyra-photogrammetry",
    service: "photogrammetry",
    slug: { fr: "photogrammetrie-kerkyra", en: "kerkyra-photogrammetry", it: "fotogrammetria-kerkyra" },
    title: { fr: "Photogrammétrie de la commune de Kerkyra", en: "Photogrammetry of Kerkyra", it: "Fotogrammetria di Kerkyra" },
    tagline: {
      fr: "Maillage 3D texturé du centre urbain et orthophotos.",
      en: "Textured 3D mesh of the urban center and orthophotos.",
      it: "Mesh 3D texturizzata del centro urbano e ortofoto.",
    },
    summary: {
      fr: "Nuage de points dense, maillage 3D texturé du centre urbain, MNS et orthophotos : un jeu de données prêt pour tout projet de cartographie et d'aménagement.",
      en: "Dense point cloud, textured 3D mesh of the urban center, DSM and orthophotos: a dataset ready for any mapping or planning project.",
      it: "Nuvola di punti densa, mesh 3D texturizzata del centro urbano, DSM e ortofoto: un dataset pronto per qualsiasi progetto di cartografia o pianificazione.",
    },
    location: GREECE,
    status: "completed",
    highlight: { value: "3D", label: { fr: "maillage texturé", en: "textured mesh", it: "mesh texturizzata" } },
    facts: [
      { label: { fr: "Commune", en: "Municipality", it: "Comune" }, value: "Kerkyra" },
      { label: { fr: "Livrables", en: "Deliverables", it: "Elaborati" }, value: { fr: "Nuage dense, maillage 3D, MNS, ortho", en: "Dense cloud, 3D mesh, DSM, ortho", it: "Nuvola densa, mesh 3D, DSM, orto" } },
    ],
    cover: media(p("kerkyra-photogrammetry", "cover.png"), { fr: "Modèle photogrammétrique de Kerkyra", en: "Photogrammetric model of Kerkyra", it: "Modello fotogrammetrico di Kerkyra" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Livrables", en: "Deliverables", it: "Elaborati" },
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
          it: [
            "Nuvola di punti densa per una maggiore precisione spaziale",
            "Mesh 3D texturizzata del centro urbano",
            "DSM e ortofoto per l'analisi territoriale",
          ],
        },
      },
    ],
    tags: ["Point cloud", "3D mesh", "Orthophoto"],
  },
  {
    id: "photogrammetry-pipeline",
    service: "photogrammetry",
    slug: { fr: "chaine-de-production-photogrammetrique", en: "photogrammetry-production-pipeline", it: "pipeline-produzione-fotogrammetrica" },
    title: { fr: "Chaîne de production photogrammétrique", en: "Photogrammetry production pipeline", it: "Pipeline di produzione fotogrammetrica" },
    tagline: {
      fr: "Des images haute résolution aux modèles 3D, MNE et orthophotos, avec Agisoft Metashape.",
      en: "From high-resolution images to 3D models, elevation models and orthophotos, with Agisoft Metashape.",
      it: "Da immagini ad alta risoluzione a modelli 3D, modelli altimetrici e ortofoto, con Agisoft Metashape.",
    },
    summary: {
      fr: "Les images haute résolution sont acquises sous plusieurs angles avec la plateforme Smartown, puis alignées automatiquement dans Agisoft Metashape. La chaîne produit un nuage de points dense, un maillage 3D précis et texturé, et des exports aux formats standards. Elle a servi pour 30 municipalités en Grèce.",
      en: "High-resolution images are captured from several angles with the Smartown platform, then aligned automatically in Agisoft Metashape. The pipeline produces a dense point cloud, an accurate textured 3D mesh and exports in standard formats. It has been used for 30 municipalities in Greece.",
      it: "Le immagini ad alta risoluzione vengono acquisite da più angolazioni con la piattaforma Smartown, poi allineate automaticamente in Agisoft Metashape. La pipeline produce una nuvola di punti densa, una mesh 3D texturizzata accurata ed esportazioni nei formati standard. È stata impiegata per 30 comuni in Grecia.",
    },
    location: GREECE,
    status: "completed",
    highlight: { value: "30", label: { fr: "municipalités en Grèce", en: "municipalities in Greece", it: "comuni in Grecia" } },
    facts: [
      { label: { fr: "Acquisition", en: "Capture", it: "Acquisizione" }, value: "Smartown", note: { fr: "Images haute résolution, plusieurs angles", en: "High-resolution images, several angles", it: "Immagini ad alta risoluzione, più angolazioni" } },
      { label: { fr: "Traitement", en: "Processing", it: "Elaborazione" }, value: "Agisoft Metashape" },
      { label: { fr: "Exports", en: "Exports", it: "Esportazioni" }, value: "OBJ, FBX, TIFF, Google Map Tiles" },
      { label: { fr: "Municipalités", en: "Municipalities", it: "Comuni" }, value: "30", note: { fr: "En Grèce", en: "In Greece", it: "In Grecia" } },
    ],
    cover: media(p("photogrammetry-pipeline", "cover.jpg"), { fr: "Orthophoto d'un quartier urbain dans Agisoft Metashape", en: "Orthophoto of an urban district in Agisoft Metashape", it: "Ortofoto di un quartiere urbano in Agisoft Metashape" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Déroulement", en: "Sequence", it: "Sequenza" },
        kind: "steps",
        items: {
          fr: [
            "Acquisition des images haute résolution sous plusieurs angles avec Smartown",
            "Import dans Agisoft Metashape et alignement automatique",
            "Génération du nuage de points dense",
            "Création d'un maillage 3D précis",
            "Application des textures photoréalistes",
            "Export du modèle final : OBJ, FBX, TIFF, Google Map Tiles",
          ],
          en: [
            "Capture of high-resolution images from several angles with Smartown",
            "Import into Agisoft Metashape and automatic alignment",
            "Dense point cloud generation",
            "Accurate 3D mesh creation",
            "Photorealistic texturing",
            "Final model export: OBJ, FBX, TIFF, Google Map Tiles",
          ],
          it: [
            "Acquisizione di immagini ad alta risoluzione da più angolazioni con Smartown",
            "Importazione in Agisoft Metashape e allineamento automatico",
            "Generazione della nuvola di punti densa",
            "Creazione di una mesh 3D accurata",
            "Texturizzazione fotorealistica",
            "Esportazione del modello finale: OBJ, FBX, TIFF, Google Map Tiles",
          ],
        },
      },
      {
        title: { fr: "Alignement des images", en: "Image alignment", it: "Allineamento delle immagini" },
        body: {
          fr: "Metashape positionne chaque prise de vue et s'appuie sur des points de contrôle pour caler le bloc dans le système de coordonnées.",
          en: "Metashape positions every shot and relies on control markers to fit the block to the coordinate system.",
          it: "Metashape posiziona ogni scatto e si appoggia a marker di controllo per adattare il blocco al sistema di coordinate.",
        },
        images: [
          media(p("photogrammetry-pipeline", "camera-alignment.jpg"), { fr: "Prises de vues alignées sur l'emprise du projet", en: "Aligned shots across the project footprint", it: "Scatti allineati sull'intera area del progetto" }, { fr: "Alignement des prises de vues", en: "Shot alignment", it: "Allineamento degli scatti" }),
          media(p("photogrammetry-pipeline", "markers.jpg"), { fr: "Point de contrôle identifié sur une image aérienne", en: "Control marker identified on an aerial image", it: "Marker di controllo individuato su un'immagine aerea" }, { fr: "Points de contrôle", en: "Control markers", it: "Marker di controllo" }),
        ],
      },
      {
        title: { fr: "Nuage dense, élévation et orthophoto", en: "Dense cloud, elevation and orthophoto", it: "Nuvola densa, quote e ortofoto" },
        body: {
          fr: "Toute la chaîne peut être automatisée et reste compatible avec les environnements BIM. Des reprises manuelles ciblées garantissent la précision métrique et géométrique.",
          en: "The whole pipeline can be automated and stays compatible with BIM environments. Targeted manual edits secure metric and geometric accuracy.",
          it: "L'intera pipeline può essere automatizzata e resta compatibile con gli ambienti BIM. Interventi manuali mirati garantiscono la precisione metrica e geometrica.",
        },
        images: [
          media(p("photogrammetry-pipeline", "dense-cloud.jpg"), { fr: "Nuage de points dense d'une route en corniche", en: "Dense point cloud of a hillside road", it: "Nuvola di punti densa di una strada collinare" }, { fr: "Nuage de points dense", en: "Dense point cloud", it: "Nuvola di punti densa" }),
          media(p("photogrammetry-pipeline", "elevation-model.jpg"), { fr: "Modèle numérique d'élévation de la zone", en: "Digital elevation model of the area", it: "Modello digitale di elevazione dell'area" }, { fr: "Modèle d'élévation", en: "Elevation model", it: "Modello di elevazione" }),
          media(p("photogrammetry-pipeline", "orthophoto.jpg"), { fr: "Orthophoto d'un bâtiment et de sa voirie", en: "Orthophoto of a building and its roads", it: "Ortofoto di un edificio e delle sue strade" }, { fr: "Orthophoto", en: "Orthophoto", it: "Ortofoto" }),
        ],
      },
    ],
    tags: ["Agisoft Metashape", "Point cloud", "Orthophoto"],
  },

  /* ──────────────────────────── Software ──────────────────────────── */
  {
    id: "tango-task-management",
    service: "software",
    slug: { fr: "tango-gestion-des-taches", en: "tango-task-management", it: "tango-gestione-attivita" },
    title: { fr: "Tango, gestion et traçabilité des tâches", en: "Tango, task management and traceability", it: "Tango, gestione delle attività e tracciabilità" },
    tagline: {
      fr: "L'outil de nos chefs d'équipe et techniciens pour assigner et suivre le travail.",
      en: "The tool our team leads and technicians use to assign and track work.",
      it: "Lo strumento con cui i nostri capisquadra e tecnici assegnano e seguono il lavoro.",
    },
    summary: {
      fr: "Tango assigne les tâches aux techniciens selon leurs compétences, leur disponibilité et leur localisation, suit les interventions en temps réel et produit des rapports de performance. Il suit aujourd'hui 53 employés.",
      en: "Tango assigns tasks to technicians based on skills, availability and location, tracks interventions in real time and produces performance reports. It currently tracks 53 employees.",
      it: "Tango assegna le attività ai tecnici in base a competenze, disponibilità e posizione, segue gli interventi in tempo reale e produce report sulle prestazioni. Oggi segue 53 dipendenti.",
    },
    status: "completed",
    highlight: { value: "53", label: { fr: "employés suivis", en: "employees tracked", it: "dipendenti seguiti" } },
    facts: [
      { label: { fr: "Utilisateurs", en: "Users", it: "Utenti" }, value: { fr: "Chefs d'équipe et techniciens", en: "Team leads and technicians", it: "Capisquadra e tecnici" } },
      { label: { fr: "Employés suivis", en: "Employees tracked", it: "Dipendenti seguiti" }, value: "53" },
      { label: { fr: "Modules", en: "Modules", it: "Moduli" }, value: { fr: "Tâches, tickets, rapports", en: "Tasks, tickets, reports", it: "Attività, ticket, report" } },
    ],
    cover: media(p("tango-task-management", "cover.png"), { fr: "Interface de l'application Tango", en: "Tango application interface", it: "Interfaccia dell'applicazione Tango" }),
    gallery: [],
    sections: [
      {
        title: { fr: "Suivi des tâches en temps réel", en: "Real-time task tracking", it: "Monitoraggio delle attività in tempo reale" },
        body: {
          fr: "Filtres par département, employé et dates d'intervention. Chaque tâche est horodatée avec sa durée d'intervention.",
          en: "Filter by department, employee and intervention dates. Every task is timestamped with its intervention duration.",
          it: "Filtri per reparto, dipendente e date di intervento. Ogni attività è registrata con data, ora e durata dell'intervento.",
        },
        images: [media(p("tango-task-management", "task-tracker.png"), { fr: "Suivi des tâches dans Tango", en: "Task tracker in Tango", it: "Monitoraggio delle attività in Tango" }, { fr: "Task Tracker", en: "Task Tracker", it: "Task Tracker" })],
      },
      {
        title: { fr: "Tickets en Kanban", en: "Kanban tickets", it: "Ticket Kanban" },
        body: {
          fr: "Colonnes À faire, En cours, En attente et Terminé pour voir l'avancement d'un coup d'œil.",
          en: "To do, In progress, Stand by and Done columns show progress at a glance.",
          it: "Le colonne Da fare, In corso, In attesa e Completato mostrano l'avanzamento a colpo d'occhio.",
        },
        tags: { fr: ["Organisation", "Priorités", "Collaboration"], en: ["Organization", "Priorities", "Collaboration"], it: ["Organizzazione", "Priorità", "Collaborazione"] },
        images: [media(p("tango-task-management", "kanban-tickets.png"), { fr: "Tableau Kanban des tickets dans Tango", en: "Kanban ticket board in Tango", it: "Bacheca Kanban dei ticket in Tango" }, { fr: "Ticket Manager", en: "Ticket Manager", it: "Ticket Manager" })],
      },
      {
        title: { fr: "Rapports de performance", en: "Performance reports", it: "Report sulle prestazioni" },
        body: {
          fr: "Jours travaillés par employé et par tâche, temps moyen d'intervention, taux de résolution.",
          en: "Days worked per employee and per task, average intervention time, resolution rate.",
          it: "Giorni lavorati per dipendente e per attività, tempo medio di intervento, tasso di risoluzione.",
        },
        images: [media(p("tango-task-management", "analytics.png"), { fr: "Tableaux de bord de performance dans Tango", en: "Performance dashboards in Tango", it: "Dashboard delle prestazioni in Tango" }, { fr: "Analytics", en: "Analytics", it: "Analisi" })],
      },
    ],
    tags: ["Web app", "Kanban", "Analytics"],
  },
  {
    id: "smartown-gis-web-app",
    service: "software",
    slug: { fr: "smartown-application-web-sig", en: "smartown-gis-web-app", it: "smartown-applicazione-web-gis" },
    title: { fr: "Smartown, application web SIG", en: "Smartown, GIS web application", it: "Smartown, applicazione web GIS" },
    tagline: {
      fr: "Créer, gérer et visualiser des projets cartographiques dans le navigateur.",
      en: "Create, manage and view mapping projects in the browser.",
      it: "Creare, gestire e visualizzare progetti cartografici nel browser.",
    },
    summary: {
      fr: "Smartown affiche des projets cartographiques volumineux sans ralentir, avec panoramas et nuages de points en 3D, édition de formes, import et export de shapefiles et import d'orthomosaïques.",
      en: "Smartown displays large mapping projects without slowing down, with 3D panoramas and point clouds, shape editing, shapefile import and export, and orthomosaic import.",
      it: "Smartown visualizza grandi progetti cartografici senza rallentamenti, con panorami 3D e nuvole di punti, modifica delle geometrie, importazione ed esportazione di shapefile e importazione di ortomosaici.",
    },
    status: "completed",
    featured: true,
    highlight: { value: "Web SIG", label: { fr: "application", en: "application", it: "applicazione" } },
    facts: [
      { label: { fr: "Type", en: "Type", it: "Tipo" }, value: { fr: "Application web SIG", en: "GIS web application", it: "Applicazione web GIS" } },
      { label: { fr: "Formats", en: "Formats", it: "Formati" }, value: { fr: "Shapefile, orthomosaïques", en: "Shapefile, orthomosaics", it: "Shapefile, ortomosaici" } },
      { label: { fr: "Visualisation", en: "Viewing", it: "Visualizzazione" }, value: { fr: "Panoramas et nuages 3D", en: "3D panoramas and clouds", it: "Panorami 3D e nuvole di punti" } },
    ],
    cover: media(p("smartown-gis-web-app", "cover.jpg"), { fr: "Carte SIG dans l'application Smartown", en: "GIS map in the Smartown application", it: "Mappa GIS nell'applicazione Smartown" }),
    gallery: [
      media(
        p("smartown-gis-web-app", "360-vision.jpg"),
        { fr: "Vue 360° : formes projetées en 3D sur le nuage de points, à côté de l'image drone", en: "360° view: shapes projected in 3D onto the point cloud, next to the drone image", it: "Vista a 360°: geometrie proiettate in 3D sulla nuvola di punti, accanto all'immagine da drone" },
        { fr: "Vision 360°", en: "360° vision", it: "Visione a 360°" },
      ),
      media(
        p("smartown-gis-web-app", "panorama-cable-map.jpg"),
        { fr: "Panorama de rue synchronisé avec le tracé d'un câble sur la carte", en: "Street panorama synced with a cable route on the map", it: "Panorama stradale sincronizzato con un percorso di cavo sulla mappa" },
        { fr: "Panorama et tracé de câble", en: "Panorama and cable route", it: "Panorama e percorso del cavo" },
      ),
      media(
        p("smartown-gis-web-app", "network-on-aerial.jpg"),
        { fr: "Réseau de poteaux et de liaisons sur image aérienne", en: "Pole and link network over aerial imagery", it: "Rete di pali e collegamenti su immagini aeree" },
        { fr: "Réseau sur image aérienne", en: "Network over aerial imagery", it: "Rete su immagini aeree" },
      ),
      media(
        p("smartown-gis-web-app", "orthophotos-on-map.jpg"),
        { fr: "Orthophotos de deux communes assemblées sur le fond cartographique", en: "Orthophotos of two municipalities laid over the base map", it: "Ortofoto di due comuni sovrapposte alla mappa di base" },
        { fr: "Orthophotos sur fond de carte", en: "Orthophotos on the base map", it: "Ortofoto sulla mappa di base" },
      ),
    ],
    sections: [
      {
        title: { fr: "Panoramas et nuages de points en 3D", en: "3D panoramas and point clouds", it: "Panorami 3D e nuvole di punti" },
        body: {
          fr: "Les panoramas s'affichent avec les formes et les nuages de points en 3D.",
          en: "Panoramas are shown together with shapes and point clouds in 3D.",
          it: "I panorami sono mostrati in 3D insieme alle geometrie e alle nuvole di punti.",
        },
        images: [media(p("smartown-gis-web-app", "3d-panoramas.png"), { fr: "Visualisation 3D et panoramas dans Smartown", en: "3D view and panoramas in Smartown", it: "Vista 3D e panorami in Smartown" }, { fr: "Panoramas 3D", en: "3D panoramas", it: "Panorami 3D" })],
      },
      {
        title: { fr: "Création et gestion des formes", en: "Shape creation and editing", it: "Creazione e modifica delle geometrie" },
        body: {
          fr: "Dessiner, modifier et déplacer des polygones et des formes personnalisées.",
          en: "Draw, edit and move polygons and custom shapes.",
          it: "Disegnare, modificare e spostare poligoni e geometrie personalizzate.",
        },
        tags: { fr: ["Dessiner", "Modifier", "Déplacer"], en: ["Draw", "Edit", "Move"], it: ["Disegnare", "Modificare", "Spostare"] },
        images: [
          media(p("smartown-gis-web-app", "shape-creation.png"), { fr: "Création de formes dans Smartown", en: "Shape creation in Smartown", it: "Creazione di geometrie in Smartown" }, { fr: "Création de formes", en: "Shape creation", it: "Creazione di geometrie" }),
          media(p("smartown-gis-web-app", "shape-management.png"), { fr: "Gestion des formes cartographiques", en: "Managing map shapes", it: "Gestione delle geometrie sulla mappa" }, { fr: "Gestion des formes", en: "Shape management", it: "Gestione delle geometrie" }),
        ],
      },
      {
        title: { fr: "Projets volumineux", en: "Large projects", it: "Grandi progetti" },
        body: {
          fr: "L'affichage reste fluide même avec de grands volumes de données.",
          en: "Display stays smooth even with large data volumes.",
          it: "La visualizzazione resta fluida anche con grandi volumi di dati.",
        },
        images: [media(p("smartown-gis-web-app", "large-projects.png"), { fr: "Projet cartographique volumineux dans Smartown", en: "Large mapping project in Smartown", it: "Grande progetto cartografico in Smartown" }, { fr: "Projet volumineux", en: "Large project", it: "Grande progetto" })],
      },
      {
        title: { fr: "Shapefiles et orthomosaïques", en: "Shapefiles and orthomosaics", it: "Shapefile e ortomosaici" },
        body: {
          fr: "Import et export de shapefiles pour travailler avec les autres outils SIG, et import d'orthomosaïques comme fond de travail.",
          en: "Shapefile import and export to work alongside other GIS tools, and orthomosaic import as a base layer.",
          it: "Importazione ed esportazione di shapefile per lavorare insieme ad altri strumenti GIS, e importazione di ortomosaici come livello di base.",
        },
        images: [
          media(p("smartown-gis-web-app", "shapefile-import-export.png"), { fr: "Import et export de shapefiles", en: "Shapefile import and export", it: "Importazione ed esportazione di shapefile" }, { fr: "Import / export Shapefile", en: "Shapefile import / export", it: "Importazione / esportazione di shapefile" }),
          media(p("smartown-gis-web-app", "orthomosaic-import.png"), { fr: "Orthomosaïque importée dans Smartown", en: "Orthomosaic imported into Smartown", it: "Ortomosaico importato in Smartown" }, { fr: "Import d'orthomosaïque", en: "Orthomosaic import", it: "Importazione di ortomosaici" }),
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

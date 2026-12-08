# Graph Report - wolo-website  (2026-12-08)

## Corpus Check
- 69 files · ~1,357,104 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 427 nodes · 1004 edges · 20 communities (15 shown, 5 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.53)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bdcb54b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- services/[slug]/page.tsx
- countries.tsx
- proxy.ts
- dependencies
- devDependencies
- compilerOptions
- cn
- Locale
- contact-form.tsx
- projects/[slug]/page.tsx
- projects.ts
- delivered-tiles.tsx
- README.md
- AGENTS.md
- not-found.tsx
- eslint.config.mjs
- next.config.ts
- build-image-manifest.py
- chain-scenes.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 30 edges
2. `hasLocale()` - 25 edges
3. `getDictionary()` - 23 edges
4. `Locale` - 21 edges
5. `routes` - 16 edges
6. `compilerOptions` - 16 edges
7. `pageMetadata()` - 15 edges
8. `Reveal()` - 14 edges
9. `getService()` - 14 edges
10. `formatNumber()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `buildScene()` --indirect_call--> `px()`  [INFERRED]
  src/components/hero/point-cloud.tsx → src/components/sections/countries-map.tsx
- `ImagePlaceholder()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/media-image.tsx → src/lib/utils.ts
- `LocaleLayout()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/layout.tsx → src/i18n/config.ts
- `LocaleLayout()` --calls--> `getDictionary()`  [EXTRACTED]
  src/app/[lang]/layout.tsx → src/i18n/get-dictionary.ts
- `generateStaticParams()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/projects/[slug]/page.tsx → src/i18n/config.ts

## Import Cycles
- None detected.

## Communities (20 total, 5 thin omitted)

### Community 0 - "services/[slug]/page.tsx"
Cohesion: 0.10
Nodes (37): teamImage, visionImage, archivo, dynamicParams, LocaleLayout(), plexMono, plexSans, viewport (+29 more)

### Community 1 - "countries.tsx"
Cohesion: 0.15
Nodes (17): Countries(), arc(), CountriesMap(), fmtCoord(), labelSide, placement, px(), py() (+9 more)

### Community 2 - "proxy.ts"
Cohesion: 0.50
Nodes (4): defaultLocale, config, preferredLocale(), proxy()

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (31): clsx, @formatjs/intl-localematcher, @hookform/resolvers, lucide-react, motion, negotiator, next, nodemailer (+23 more)

### Community 4 - "devDependencies"
Cohesion: 0.07
Nodes (29): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/turbopack, @types/negotiator (+21 more)

### Community 5 - "compilerOptions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 6 - "cn"
Cohesion: 0.10
Nodes (25): Gallery(), GalleryImage, Labels, Props, arrange(), Arrow(), CardTile(), ease (+17 more)

### Community 7 - "Locale"
Cohesion: 0.09
Nodes (28): BarList(), BarRow, Props, Comparison(), DataTable(), CHART_COLORS, COUNTERS, HomeHero() (+20 more)

### Community 8 - "contact-form.tsx"
Cohesion: 0.27
Nodes (10): POST(), ContactForm(), Labels, Status, checkCv(), ContactErrorKey, ContactInput, contactSchema (+2 more)

### Community 9 - "projects/[slug]/page.tsx"
Cohesion: 0.14
Nodes (33): AboutPage(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), generateMetadata(), HomePage(), generateMetadata() (+25 more)

### Community 10 - "projects.ts"
Cohesion: 0.12
Nodes (19): ProjectCard(), Props, text(), ImagePlaceholder(), MediaImage(), Props, dataChain, imageManifest (+11 more)

### Community 11 - "delivered-tiles.tsx"
Cohesion: 0.07
Nodes (36): DeliveredTiles(), from, layout, numberSize, appear(), contour(), Contours(), draw() (+28 more)

### Community 12 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 19 - "chain-scenes.ts"
Cohesion: 0.06
Nodes (37): appFrame, appMap, appMini, appRows, bim(), bimEdges, Box, boxEdges() (+29 more)

## Knowledge Gaps
- **145 isolated node(s):** `eslintConfig`, `nextConfig`, `name`, `version`, `private` (+140 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `services/[slug]/page.tsx`, `countries.tsx`, `Locale`, `contact-form.tsx`, `projects.ts`, `delivered-tiles.tsx`, `chain-scenes.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Why does `hasLocale()` connect `projects/[slug]/page.tsx` to `services/[slug]/page.tsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `devDependencies`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `nextConfig`, `name` to the rest of the system?**
  _145 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `services/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10282485875706214 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
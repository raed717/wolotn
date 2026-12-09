# Graph Report - wolo-website  (2026-12-09)

## Corpus Check
- 81 files · ~1,379,512 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 496 nodes · 1108 edges · 26 communities (22 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.53)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51714892`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- about/page.tsx
- contact.php
- config.ts
- dependencies
- devDependencies
- compilerOptions
- cn
- delivered-tiles.tsx
- optimize-images.mjs
- projects/[slug]/page.tsx
- preview.mjs
- about.ts
- WOLO website
- AGENTS.md
- fix-segment-files.mjs
- eslint.config.mjs
- image-loader.ts
- build-image-manifest.py
- manifest.ts
- chain-scenes.ts
- chain-engine.ts
- contact-form.tsx
- data-chain.tsx
- media-image.tsx
- ChainEngine

## God Nodes (most connected - your core abstractions)
1. `cn()` - 30 edges
2. `hasLocale()` - 25 edges
3. `getDictionary()` - 23 edges
4. `Locale` - 21 edges
5. `routes` - 19 edges
6. `pageMetadata()` - 16 edges
7. `compilerOptions` - 16 edges
8. `Reveal()` - 14 edges
9. `getService()` - 14 edges
10. `formatNumber()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `generateStaticParams()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/projects/[slug]/page.tsx → src/i18n/config.ts
- `generateStaticParams()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/services/[slug]/page.tsx → src/i18n/config.ts
- `buildScene()` --indirect_call--> `px()`  [INFERRED]
  src/components/hero/point-cloud.tsx → src/components/sections/countries-map.tsx
- `ImagePlaceholder()` --calls--> `cn()`  [EXTRACTED]
  src/components/ui/media-image.tsx → src/lib/utils.ts
- `HomePage()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/page.tsx → src/i18n/config.ts

## Import Cycles
- None detected.

## Communities (26 total, 4 thin omitted)

### Community 0 - "about/page.tsx"
Cohesion: 0.08
Nodes (46): AboutPage(), generateMetadata(), teamImage, visionImage, ContactPage(), generateMetadata(), dynamicParams, generateMetadata() (+38 more)

### Community 1 - "contact.php"
Cohesion: 0.24
Nodes (4): build_message(), encode_header(), mailbox(), one_line()

### Community 2 - "config.ts"
Cohesion: 0.10
Nodes (18): metadata, dynamic, sitemap(), notFoundCopy, NavService, Props, SiteHeader(), defaultLocale (+10 more)

### Community 3 - "dependencies"
Cohesion: 0.08
Nodes (25): clsx, @hookform/resolvers, lucide-react, motion, next, dependencies, clsx, @hookform/resolvers (+17 more)

### Community 4 - "devDependencies"
Cohesion: 0.07
Nodes (27): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, sharp, tailwindcss, @tailwindcss/turbopack (+19 more)

### Community 5 - "compilerOptions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 6 - "cn"
Cohesion: 0.07
Nodes (37): arrange(), Arrow(), CardTile(), ease, ExplorerItem, ExplorerLabels, FeatureTile(), Figure() (+29 more)

### Community 7 - "delivered-tiles.tsx"
Cohesion: 0.13
Nodes (19): BarList(), BarRow, Props, Comparison(), DataTable(), CHART_COLORS, buildScene(), CLASS_COLORS (+11 more)

### Community 8 - "optimize-images.mjs"
Cohesion: 0.27
Nodes (9): cacheDir, main(), outDir, processImage(), publicDir, root, SOURCES, walk() (+1 more)

### Community 9 - "projects/[slug]/page.tsx"
Cohesion: 0.07
Nodes (51): HomePage(), dynamicParams, generateMetadata(), generateStaticParams(), load(), ProjectPage(), ProjectSection(), SectionItems() (+43 more)

### Community 10 - "preview.mjs"
Cohesion: 0.22
Nodes (4): LOCALES, port, root, TYPES

### Community 11 - "about.ts"
Cohesion: 0.12
Nodes (24): appear(), contour(), Contours(), draw(), Fiber(), FigureMotif(), Floorplan(), Footprints() (+16 more)

### Community 12 - "WOLO website"
Cohesion: 0.22
Nodes (8): Building, Checks after deploying, Deployment (OVH shared hosting, SFTP), Development, First deployment, Later deployments, Project layout, WOLO website

### Community 14 - "fix-segment-files.mjs"
Cohesion: 0.67
Nodes (3): filesUnder(), outDir, walk()

### Community 16 - "image-loader.ts"
Cohesion: 0.43
Nodes (5): nextConfig, imageLoader(), WIDTHS, IMAGE_THUMB_WIDTHS, IMAGE_WIDTHS

### Community 19 - "chain-scenes.ts"
Cohesion: 0.10
Nodes (22): appMap, appRows, bim(), bimEdges, Box, boxEdges(), buildings, cables (+14 more)

### Community 21 - "chain-engine.ts"
Cohesion: 0.14
Nodes (12): CLASS_COLOR, COL, Layer, LAYER_OPACITY, LAYERS, OPA, ORDER, POS (+4 more)

### Community 22 - "contact-form.tsx"
Cohesion: 0.17
Nodes (13): ContactForm(), Labels, Status, en, Dictionary, fr, it, checkCv() (+5 more)

### Community 23 - "data-chain.tsx"
Cohesion: 0.15
Nodes (12): pointColor(), appFrame, appMini, overlays, pop, STAGE, terminals, ChainStep (+4 more)

### Community 24 - "media-image.tsx"
Cohesion: 0.33
Nodes (6): ImagePlaceholder(), MediaImage(), Props, imageManifest, hasImage(), media

### Community 25 - "ChainEngine"
Cohesion: 0.43
Nodes (3): ChainEngine, clamp01(), ease()

## Knowledge Gaps
- **166 isolated node(s):** `eslintConfig`, `nextConfig`, `name`, `version`, `private` (+161 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `about/page.tsx`, `config.ts`, `delivered-tiles.tsx`, `projects/[slug]/page.tsx`, `contact-form.tsx`, `data-chain.tsx`, `media-image.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Why does `hasLocale()` connect `about/page.tsx` to `projects/[slug]/page.tsx`, `config.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `routes` connect `about/page.tsx` to `projects/[slug]/page.tsx`, `config.ts`, `delivered-tiles.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `nextConfig`, `name` to the rest of the system?**
  _166 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `about/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08186341022161918 - nodes in this community are weakly interconnected._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10114942528735632 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
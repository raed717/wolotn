# Graph Report - wolo-website  (2026-12-08)

## Corpus Check
- 80 files · ~1,366,861 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 476 nodes · 1073 edges · 21 communities (17 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 9 edges (avg confidence: 0.53)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51714892`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- config.ts
- contact.php
- media-image.tsx
- dependencies
- devDependencies
- compilerOptions
- cn
- utils.ts
- optimize-images.mjs
- projects/[slug]/page.tsx
- preview.mjs
- delivered-tiles.tsx
- WOLO website
- AGENTS.md
- fix-segment-files.mjs
- eslint.config.mjs
- image-loader.ts
- build-image-manifest.py
- manifest.ts
- chain-scenes.ts

## God Nodes (most connected - your core abstractions)
1. `cn()` - 30 edges
2. `hasLocale()` - 25 edges
3. `getDictionary()` - 23 edges
4. `Locale` - 21 edges
5. `routes` - 19 edges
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

## Communities (21 total, 4 thin omitted)

### Community 0 - "config.ts"
Cohesion: 0.06
Nodes (44): metadata, dynamicParams, LocaleLayout(), viewport, dynamic, metadata, dynamic, sitemap() (+36 more)

### Community 1 - "contact.php"
Cohesion: 0.24
Nodes (4): build_message(), encode_header(), mailbox(), one_line()

### Community 2 - "media-image.tsx"
Cohesion: 0.36
Nodes (5): ImagePlaceholder(), Props, imageManifest, hasImage(), media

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
Cohesion: 0.06
Nodes (41): Gallery(), GalleryImage, Labels, Props, arrange(), Arrow(), CardTile(), ease (+33 more)

### Community 7 - "utils.ts"
Cohesion: 0.07
Nodes (33): BarList(), BarRow, Props, Comparison(), DataTable(), CHART_COLORS, ContactForm(), Labels (+25 more)

### Community 8 - "optimize-images.mjs"
Cohesion: 0.27
Nodes (9): cacheDir, main(), outDir, processImage(), publicDir, root, SOURCES, walk() (+1 more)

### Community 9 - "projects/[slug]/page.tsx"
Cohesion: 0.08
Nodes (61): AboutPage(), generateMetadata(), teamImage, visionImage, ContactPage(), generateMetadata(), generateMetadata(), generateMetadata() (+53 more)

### Community 10 - "preview.mjs"
Cohesion: 0.22
Nodes (4): LOCALES, port, root, TYPES

### Community 11 - "delivered-tiles.tsx"
Cohesion: 0.09
Nodes (29): from, layout, numberSize, appear(), contour(), Contours(), draw(), Fiber() (+21 more)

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
Cohesion: 0.06
Nodes (37): appFrame, appMap, appMini, appRows, bim(), bimEdges, Box, boxEdges() (+29 more)

## Knowledge Gaps
- **160 isolated node(s):** `eslintConfig`, `nextConfig`, `name`, `version`, `private` (+155 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `cn` to `config.ts`, `media-image.tsx`, `utils.ts`, `projects/[slug]/page.tsx`, `delivered-tiles.tsx`, `chain-scenes.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `hasLocale()` connect `projects/[slug]/page.tsx` to `config.ts`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **Why does `routes` connect `config.ts` to `projects/[slug]/page.tsx`, `delivered-tiles.tsx`, `utils.ts`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `nextConfig`, `name` to the rest of the system?**
  _160 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06378378378378378 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
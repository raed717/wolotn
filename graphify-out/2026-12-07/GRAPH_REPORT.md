# Graph Report - wolo-website  (2026-12-07)

## Corpus Check
- 58 files · ~1,181,731 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 319 nodes · 758 edges · 19 communities (14 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.5)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0af585f1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- config.ts
- projects/[slug]/page.tsx
- [lang]/page.tsx
- dependencies
- devDependencies
- compilerOptions
- services/[slug]/page.tsx
- get-dictionary.ts
- contact-form.tsx
- hasLocale
- project-filter.tsx
- proxy.ts
- README.md
- AGENTS.md
- not-found.tsx
- eslint.config.mjs
- next.config.ts
- build-image-manifest.py

## God Nodes (most connected - your core abstractions)
1. `hasLocale()` - 25 edges
2. `getDictionary()` - 23 edges
3. `Locale` - 18 edges
4. `cn()` - 18 edges
5. `compilerOptions` - 16 edges
6. `routes` - 15 edges
7. `pageMetadata()` - 15 edges
8. `formatNumber()` - 11 edges
9. `company` - 10 edges
10. `getProjectsByService()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `generateStaticParams()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/projects/[slug]/page.tsx → src/i18n/config.ts
- `generateStaticParams()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/services/[slug]/page.tsx → src/i18n/config.ts
- `LocaleLayout()` --calls--> `hasLocale()`  [EXTRACTED]
  src/app/[lang]/layout.tsx → src/i18n/config.ts
- `LocaleLayout()` --calls--> `getDictionary()`  [EXTRACTED]
  src/app/[lang]/layout.tsx → src/i18n/get-dictionary.ts
- `HomePage()` --calls--> `getProjectsByService()`  [EXTRACTED]
  src/app/[lang]/page.tsx → src/data/projects.ts

## Import Cycles
- None detected.

## Communities (19 total, 5 thin omitted)

### Community 0 - "config.ts"
Cohesion: 0.11
Nodes (32): archivo, dynamicParams, LocaleLayout(), plexMono, plexSans, viewport, sitemap(), SiteFooter() (+24 more)

### Community 1 - "projects/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): dynamicParams, generateMetadata(), generateStaticParams(), load(), ProjectPage(), ProjectSection(), toGallery(), val() (+23 more)

### Community 2 - "[lang]/page.tsx"
Cohesion: 0.10
Nodes (27): teamImage, visionImage, cardFrom, HomePage(), FiguresLedger(), initials(), Leadership(), Organizations() (+19 more)

### Community 3 - "dependencies"
Cohesion: 0.06
Nodes (31): clsx, @formatjs/intl-localematcher, @hookform/resolvers, lucide-react, motion, negotiator, next, nodemailer (+23 more)

### Community 4 - "devDependencies"
Cohesion: 0.07
Nodes (29): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, tailwindcss, @tailwindcss/turbopack, @types/negotiator (+21 more)

### Community 5 - "compilerOptions"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, **/*.mts, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules (+20 more)

### Community 6 - "services/[slug]/page.tsx"
Cohesion: 0.15
Nodes (20): dynamicParams, generateMetadata(), generateStaticParams(), load(), ServicePage(), BarList(), BarRow, Props (+12 more)

### Community 7 - "get-dictionary.ts"
Cohesion: 0.14
Nodes (14): COUNTERS, HomeHero(), SWATCHES, buildScene(), CLASS_COLORS, ClassId, mulberry32(), PointCloud() (+6 more)

### Community 8 - "contact-form.tsx"
Cohesion: 0.27
Nodes (10): POST(), ContactForm(), Labels, Status, checkCv(), ContactErrorKey, ContactInput, contactSchema (+2 more)

### Community 9 - "hasLocale"
Cohesion: 0.32
Nodes (13): AboutPage(), generateMetadata(), ContactPage(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), ProjectsPage() (+5 more)

### Community 10 - "project-filter.tsx"
Cohesion: 0.40
Nodes (5): Filter, Item, ProjectFilter(), Props, subscribeHash()

### Community 11 - "proxy.ts"
Cohesion: 0.50
Nodes (4): defaultLocale, config, preferredLocale(), proxy()

### Community 12 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

## Knowledge Gaps
- **115 isolated node(s):** `eslintConfig`, `nextConfig`, `name`, `version`, `private` (+110 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `devDependencies`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **Why does `hasLocale()` connect `hasLocale` to `config.ts`, `projects/[slug]/page.tsx`, `[lang]/page.tsx`, `services/[slug]/page.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **What connects `eslintConfig`, `nextConfig`, `name` to the rest of the system?**
  _115 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `config.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11312217194570136 - nodes in this community are weakly interconnected._
- **Should `projects/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09615384615384616 - nodes in this community are weakly interconnected._
- **Should `[lang]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10420168067226891 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06451612903225806 - nodes in this community are weakly interconnected._
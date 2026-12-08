import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd } from "@/lib/seo";
import { DrawLine, Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href: string };

/** Breadcrumb label per language, read from the first crumb's path. */
const crumbLabel: Record<string, string> = { fr: "Fil d'Ariane", en: "Breadcrumb", it: "Percorso di navigazione" };

type Props = {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
};

/** Dark page header for inner pages: breadcrumb, H1, lead and an optional aside. */
export function PageHeader({ crumbs, eyebrow, title, lead, children, className }: Props) {
  return (
    <section className={cn("on-ink relative bg-ink text-paper", className)}>
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-28 md:px-8 md:pb-20 md:pt-36">
        <Reveal from="up" duration={0.6}>
        <nav aria-label={crumbLabel[crumbs[0]?.href.split("/")[1] ?? ""] ?? "Breadcrumb"}>
          <ol className="label flex flex-wrap items-center gap-x-2 gap-y-1 text-mist">
            {crumbs.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-ink-line">/</span>}
                {i < crumbs.length - 1 ? (
                  <Link href={c.href} className="hover:text-paper">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-paper">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal from="left" delay={0.08} className="lg:col-span-8">
            {eyebrow && <p className="label text-mist">{eyebrow}</p>}
            <h1 className={cn("display text-[clamp(2.25rem,5.5vw,4.5rem)]", eyebrow && "mt-4")}>{title}</h1>
            {lead && <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist md:text-lg">{lead}</p>}
          </Reveal>
          {children && (
            <Reveal from="right" delay={0.2} className="lg:col-span-4">
              {children}
            </Reveal>
          )}
        </div>
      </div>
      <DrawLine className="fiber h-0.5" delay={0.3} />
      <JsonLd data={breadcrumbJsonLd(crumbs.map((c) => ({ name: c.name, path: c.href })))} />
    </section>
  );
}

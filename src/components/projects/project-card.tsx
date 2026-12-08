import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaImage } from "@/components/ui/media-image";
import type { Project } from "@/data/projects";
import { getService } from "@/data/services";
import type { Locale } from "@/i18n/config";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
  locale: Locale;
  sizes?: string;
  className?: string;
  headingLevel?: "h2" | "h3";
};

const text = (v: Project["facts"][number]["value"], locale: Locale) => (typeof v === "string" ? v : v[locale]);

export function ProjectCard({ project, locale, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", className, headingLevel: H = "h3" }: Props) {
  const service = getService(project.service);
  return (
    <article className={cn("group relative flex flex-col bg-paper has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-violet has-[:focus-visible]:outline", className)}>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink">
        <MediaImage
          media={project.cover}
          locale={locale}
          sizes={sizes}
          fill
          imgClassName="transition-transform duration-700 ease-[var(--ease-survey)] group-hover:scale-[1.03]"
        />
        {project.status === "ongoing" && (
          <span className="label absolute left-3 top-3 bg-ink px-2 py-1 text-[0.6875rem] text-paper">●&nbsp;{{ fr: "En cours", en: "Ongoing", it: "In corso" }[locale]}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="label text-graphite">
          {service.name[locale]}
          {project.location && <span className="text-line"> / </span>}
          {project.location?.[locale]}
        </p>
        <H className="display-tight mt-3 text-xl">
          <Link href={routes.project(locale, project)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title[locale]}
          </Link>
        </H>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-graphite">{project.tagline[locale]}</p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          {project.highlight ? (
            <p>
              <span className="display-tight block text-2xl text-violet">{text(project.highlight.value, locale)}</span>
              <span className="label text-graphite">{project.highlight.label[locale]}</span>
            </p>
          ) : (
            <span />
          )}
          <ArrowUpRight aria-hidden className="size-5 shrink-0 text-graphite transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet" />
        </div>
      </div>
      <div aria-hidden className="fiber absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
    </article>
  );
}

"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

const copy = {
  fr: {
    title: "Page introuvable",
    body: "Cette adresse ne correspond à aucune page. Elle a peut-être changé lors de la refonte du site.",
    home: "Retour à l'accueil",
    projects: "Voir les projets",
  },
  en: {
    title: "Page not found",
    body: "This address does not match any page. It may have changed when the site was rebuilt.",
    home: "Back to home",
    projects: "See projects",
  },
  it: {
    title: "Pagina non trovata",
    body: "Questo indirizzo non corrisponde a nessuna pagina. Potrebbe essere cambiato con il rifacimento del sito.",
    home: "Torna alla home",
    projects: "Vedi i progetti",
  },
};

export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang === "en" || params?.lang === "it" ? params.lang : "fr";
  const t = copy[lang];
  return (
    <section className="on-ink flex min-h-[80svh] items-center bg-ink text-paper">
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:px-8">
        <p className="label text-mist">404</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5.5rem)]">{t.title}</h1>
        <p className="mt-6 max-w-lg leading-relaxed text-mist">{t.body}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/${lang}`} className="bg-paper px-5 py-3 text-sm font-medium text-ink hover:bg-signal">
            {t.home}
          </Link>
          <Link href={`/${lang}/projects`} className="border border-ink-line px-5 py-3 text-sm font-medium hover:border-paper">
            {t.projects}
          </Link>
        </div>
      </div>
    </section>
  );
}

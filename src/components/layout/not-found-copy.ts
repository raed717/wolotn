import type { Localized } from "@/i18n/config";

/** 404 wording, shared by [lang]/not-found.tsx and the site-wide global-not-found.tsx. */
export const notFoundCopy: Localized<{ title: string; body: string; home: string; projects: string }> = {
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

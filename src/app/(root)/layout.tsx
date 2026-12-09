import type { Metadata } from "next";
import { company } from "@/data/company";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: "WOLO",
  robots: { index: false, follow: true },
  alternates: { canonical: routes.home("fr") },
};

/**
 * Picks the language for "/" in the browser: saved choice (wolo_locale cookie, set by
 * the language switcher), then the browser languages, then French.
 * On the hosting, public/.htaccess does the same redirect before this page is served;
 * this is the fallback for any server without it.
 */
const pickLanguage = `(function(){var L=["fr","en","it"],m=document.cookie.match(/(?:^|;\\s*)wolo_locale=(fr|en|it)(?:;|$)/),l=m&&m[1];if(!l){var n=navigator.languages||[navigator.language||""];for(var i=0;i<n.length&&!l;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>-1)l=c}}location.replace("/"+(l||"fr")+location.search+location.hash)})();`;

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
        <noscript>
          <meta httpEquiv="refresh" content={`0; url=${routes.home("fr")}`} />
        </noscript>
      </head>
      <body style={{ margin: 0, minHeight: "100vh", display: "grid", placeItems: "center", background: "#150a24", color: "#f4f4f6", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

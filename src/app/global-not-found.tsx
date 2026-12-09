import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import { notFoundCopy } from "@/components/layout/not-found-copy";
import { localeTags, locales } from "@/i18n/config";
import { fontVariables } from "@/lib/fonts";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "404 | WOLO",
  robots: { index: false, follow: true },
};

/**
 * The static export writes this page to 404.html, which Apache serves for every
 * unknown address (ErrorDocument in public/.htaccess). One file serves the three
 * languages: this script reads the first path segment before the first paint and
 * the style below shows the matching copy (French by default).
 */
const detectLanguage = `(function(){var m=/^\\/(en|it)(\\/|$)/.exec(location.pathname),l=m?m[1]:"fr",d=document.documentElement;d.lang=${JSON.stringify(
  localeTags,
)}[l];d.setAttribute("data-lang",l)})();`;
const showLanguage =
  "[data-copy]{display:none}html:not([data-lang=en]):not([data-lang=it]) [data-copy=fr],html[data-lang=en] [data-copy=en],html[data-lang=it] [data-copy=it]{display:block}";

export default function GlobalNotFound() {
  return (
    <html lang={localeTags.fr} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: detectLanguage }} />
        <style dangerouslySetInnerHTML={{ __html: showLanguage }} />
      </head>
      <body className="on-ink flex min-h-dvh flex-col bg-ink text-paper">
        <header className="mx-auto w-full max-w-7xl px-5 pt-6 md:px-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <Image src="/brand/wolo-mark.png" alt="" width={44} height={20} className="h-5 w-auto" />
            <span className="display text-lg tracking-tight">WOLO</span>
          </Link>
        </header>
        <main className="flex flex-1 items-center">
          {locales.map((l) => {
            const t = notFoundCopy[l];
            return (
              <div key={l} data-copy={l} lang={localeTags[l]} className="mx-auto w-full max-w-7xl px-5 py-20 md:px-8">
                <p className="label text-mist">404</p>
                <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5.5rem)]">{t.title}</h1>
                <p className="mt-6 max-w-lg leading-relaxed text-mist">{t.body}</p>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Link href={routes.home(l)} className="bg-paper px-5 py-3 text-sm font-medium text-ink hover:bg-signal">
                    {t.home}
                  </Link>
                  <Link href={routes.projects(l)} className="border border-ink-line px-5 py-3 text-sm font-medium hover:border-paper">
                    {t.projects}
                  </Link>
                </div>
              </div>
            );
          })}
        </main>
      </body>
    </html>
  );
}

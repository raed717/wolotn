import Image from "next/image";
import Link from "next/link";
import { company } from "@/data/company";
import { services } from "@/data/services";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { routes } from "@/lib/routes";
import { LinkedInIcon, FacebookIcon } from "@/components/ui/social-icons";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="on-ink bg-ink text-paper">
      <div aria-hidden className="fiber h-0.5" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-4">
          <Link href={routes.home(locale)} className="inline-flex items-center gap-3">
            <Image src="/brand/wolo-mark.png" alt="" width={66} height={30} className="h-7 w-auto" />
            <span className="display text-2xl">WOLO</span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{dict.footer.tagline}</p>
          <div className="mt-6 flex gap-2">
            <a href={company.social.linkedin} target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded border border-ink-line text-mist transition-colors hover:border-signal hover:text-paper">
              <LinkedInIcon className="size-4" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded border border-ink-line text-mist transition-colors hover:border-signal hover:text-paper">
              <FacebookIcon className="size-4" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>

        <nav aria-label={dict.footer.services} className="md:col-span-3">
          <h2 className="label text-mist">{dict.footer.services}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={routes.service(locale, s)} className="hover:text-signal">
                  {s.name[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={dict.footer.company} className="md:col-span-2">
          <h2 className="label text-mist">{dict.footer.company}</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href={routes.projects(locale)} className="hover:text-signal">{dict.nav.projects}</Link></li>
            <li><Link href={routes.about(locale)} className="hover:text-signal">{dict.nav.about}</Link></li>
            <li><Link href={routes.contact(locale)} className="hover:text-signal">{dict.nav.contact}</Link></li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="label text-mist">{dict.footer.contact}</h2>
          <address className="mt-4 space-y-2.5 text-sm not-italic">
            <p className="text-mist">{company.address.display[locale]}</p>
            <p><a href={`mailto:${company.email}`} className="hover:text-signal">{company.email}</a></p>
            <p><a href={company.phoneHref} className="font-mono hover:text-signal">{company.phone}</a></p>
          </address>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>© WOLO. {dict.footer.rights}</p>
          <p className="font-mono">36.8475° N · 10.1951° E</p>
        </div>
      </div>
    </footer>
  );
}

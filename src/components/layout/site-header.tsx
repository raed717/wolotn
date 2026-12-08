"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { localeLabels, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import type { Alternates } from "@/lib/routes";
import { cn } from "@/lib/utils";

type NavService = { id: string; name: string; summary: string; href: string };

type Props = {
  locale: Locale;
  nav: Dictionary["nav"];
  services: NavService[];
  links: { home: string; services: string; projects: string; about: string; contact: string };
  switchMap: Record<string, Alternates>;
};

export function SiteHeader({ locale, nav, services, links, switchMap }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const menuId = useId();
  const dropdownId = useId();

  // The header sits on the dark hero on the home page and becomes solid once the page scrolls.
  const overHero = pathname === links.home;
  const solid = scrolled || !overHero || menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    if (!servicesOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!servicesRef.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setServicesOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const primary = [
    { href: links.projects, label: nav.projects },
    { href: links.about, label: nav.about },
    { href: links.contact, label: nav.contact },
  ];

  return (
    <header
      className={cn(
        "on-ink fixed inset-x-0 top-0 z-50 text-paper transition-colors duration-300",
        solid ? "border-b border-ink-line bg-ink/95 backdrop-blur" : "bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-paper focus:px-3 focus:py-2 focus:text-ink"
      >
        {nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-[4.5rem] md:px-8">
        <Link href={links.home} className="flex items-center gap-3" aria-label={`WOLO, ${nav.home}`}>
          <Image src="/brand/wolo-mark.png" alt="" width={44} height={20} priority className="h-5 w-auto" />
          <span className="display text-lg tracking-tight">WOLO</span>
        </Link>

        <nav aria-label={{ fr: "Navigation principale", en: "Main navigation", it: "Navigazione principale" }[locale]} className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            <li ref={servicesRef} className="relative">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls={dropdownId}
                onClick={() => setServicesOpen((o) => !o)}
                className={cn(
                  "flex items-center gap-1.5 rounded px-3 py-2 transition-colors hover:text-signal",
                  isActive(links.services) && "text-signal",
                )}
              >
                {nav.services}
                <ChevronDown aria-hidden className={cn("size-4 transition-transform", servicesOpen && "rotate-180")} />
              </button>
              <div
                id={dropdownId}
                hidden={!servicesOpen}
                className="absolute left-0 top-full mt-3 w-[26rem] border border-ink-line bg-ink-raised p-2 shadow-2xl"
              >
                <ul>
                  {services.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={s.href}
                        className="group block px-4 py-3 transition-colors hover:bg-ink"
                        aria-current={isActive(s.href) ? "page" : undefined}
                      >
                        <span className="block font-medium group-hover:text-signal">{s.name}</span>
                        <span className="mt-0.5 block text-[0.8125rem] leading-snug text-mist">{s.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={links.services} className="label mt-1 block border-t border-ink-line px-4 pb-2 pt-3 text-mist hover:text-signal">
                  {nav.allServices} →
                </Link>
              </div>
            </li>
            {primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn("rounded px-3 py-2 transition-colors hover:text-signal", isActive(item.href) && "text-signal")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <nav aria-label={nav.language} className="flex items-center rounded border border-ink-line p-0.5">
            {locales.map((l) => {
              const current = l === locale;
              return (
                <Link
                  key={l}
                  href={switchMap[pathname]?.[l] ?? `/${l}`}
                  hrefLang={l}
                  lang={l}
                  aria-current={current ? "true" : undefined}
                  title={localeLabels[l].long}
                  onClick={() => (document.cookie = `wolo_locale=${l}; path=/; max-age=31536000; samesite=lax`)}
                  className={cn(
                    "label rounded-sm px-2 py-1 transition-colors",
                    current ? "bg-paper/10 text-paper" : "text-mist hover:text-paper",
                  )}
                >
                  <span aria-hidden>{localeLabels[l].short}</span>
                  <span className="sr-only">{localeLabels[l].long}</span>
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="grid size-10 place-items-center rounded lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? nav.closeMenu : nav.openMenu}</span>
            {menuOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id={menuId} hidden={!menuOpen} className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-ink-line bg-ink lg:hidden">
        <nav aria-label={{ fr: "Navigation mobile", en: "Mobile navigation", it: "Navigazione mobile" }[locale]} className="px-5 py-6">
          <p className="label text-mist">{nav.services}</p>
          <ul className="mt-3 divide-y divide-ink-line border-y border-ink-line">
            {services.map((s) => (
              <li key={s.id}>
                <Link href={s.href} className="block py-3.5 text-lg" aria-current={isActive(s.href) ? "page" : undefined}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 space-y-1">
            {[{ href: links.home, label: nav.home }, { href: links.services, label: nav.allServices }, ...primary].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="display-tight block py-2 text-3xl" aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

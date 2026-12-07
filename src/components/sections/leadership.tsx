import Image from "next/image";
import { leadership } from "@/data/about";
import { Reveal } from "@/components/ui/reveal";
import type { Locale } from "@/i18n/config";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** Leadership cards. Portraits fall back to a monogram placeholder until photos are supplied. */
export function Leadership({ locale, photoPlaceholder }: { locale: Locale; photoPlaceholder: string }) {
  return (
    <ul className="grid gap-px bg-line sm:grid-cols-3">
      {leadership.map((person, i) => (
        <Reveal as="li" key={person.name} from="up" delay={i * 0.12} className="bg-paper">
          <div className="relative aspect-[4/5] overflow-hidden bg-survey">
            {person.photo ? (
              <Image src={person.photo} alt={person.name} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
            ) : (
              <div role="img" aria-label={`${person.name}, ${photoPlaceholder}`} className="flex h-full flex-col items-center justify-center gap-3 border-b border-dashed border-line">
                <span aria-hidden className="display text-5xl text-violet/25">{initials(person.name)}</span>
                <span className="label text-graphite">{photoPlaceholder}</span>
              </div>
            )}
          </div>
          <div className="p-5">
            <p className="display-tight text-lg">{person.name}</p>
            <p className="mt-1 text-sm text-graphite">{person.role[locale]}</p>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

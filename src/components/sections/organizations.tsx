import Image from "next/image";
import { organizations } from "@/data/about";
import { Reveal } from "@/components/ui/reveal";
import type { Locale } from "@/i18n/config";

export function Organizations({ locale, labels }: { locale: Locale; labels: { municipalities: string; partners: string } }) {
  const groups = [
    { title: labels.municipalities, items: organizations.filter((o) => o.kind === "municipality") },
    { title: labels.partners, items: organizations.filter((o) => o.kind === "partner") },
  ];
  return (
    <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
      {groups.map((g, gi) => (
        <div key={g.title}>
          <h3 className="label text-graphite">{g.title}</h3>
          <ul className="mt-4 grid gap-px bg-line" style={{ gridTemplateColumns: `repeat(${g.items.length}, minmax(0, 1fr))` }}>
            {g.items.map((o, i) => (
              <Reveal as="li" key={o.logo.src} from="scale" delay={gi * 0.25 + i * 0.08} className="flex flex-col items-center gap-3 bg-paper px-4 py-6 text-center">
                <Image src={o.logo.src} alt={o.logo.alt[locale]} width={o.logo.width} height={o.logo.height} sizes="120px" className="h-16 w-auto object-contain md:h-20" />
                <span className="text-xs text-graphite">{o.name[locale]}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

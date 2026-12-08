import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2";
  className?: string;
  tone?: "light" | "dark";
  action?: React.ReactNode;
  /** Id for the heading, so a section can point at it with aria-labelledby. */
  id?: string;
};

export function SectionHeading({ eyebrow, title, lead, as: Tag = "h2", className, tone = "light", action, id }: Props) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-3xl">
        {eyebrow && <p className={cn("label", tone === "dark" ? "text-mist" : "text-graphite")}>{eyebrow}</p>}
        <Tag id={id} className={cn("display-tight text-3xl md:text-[2.75rem]", eyebrow && "mt-4")}>{title}</Tag>
        {lead && (
          <p className={cn("mt-5 max-w-2xl text-base leading-relaxed md:text-lg", tone === "dark" ? "text-mist" : "text-graphite")}>
            {lead}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  level = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  level?: "h1" | "h2";
  className?: string;
}) {
  const Heading = level;

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold tracking-[0.16em] text-accent uppercase">
          {eyebrow}
        </p>
      )}
      <Heading className="text-balance font-display text-3xl leading-tight text-primary sm:text-4xl">
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-4 text-balance text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

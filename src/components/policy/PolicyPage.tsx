import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Section = { title: string; body: string };

export function PolicyPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Section[];
}) {
  return (
    <Container className="max-w-3xl py-16 sm:py-24">
      <SectionHeading
        level="h1"
        align="left"
        eyebrow={eyebrow}
        title={title}
        subtitle={intro}
      />
      <div className="mt-12 space-y-8">
        {sections.map((section, i) => (
          <div key={section.title} className="flex gap-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 font-display text-sm text-accent">
              {i + 1}
            </span>
            <div>
              <h2 className="font-display text-lg text-primary">
                {section.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">
                {section.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

import { getTranslations } from "next-intl/server";
import { Quotes } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Testimonial = { quote: string; name: string; role: string };

export async function Testimonials() {
  const t = await getTranslations("Home.testimonials");
  const items = t.raw("items") as Testimonial[];

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col rounded-2xl border border-border bg-surface-raised p-7"
            >
              <Quotes size={28} weight="fill" className="text-accent/50" />
              <blockquote className="mt-4 flex-1 text-balance leading-relaxed text-primary-soft">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-semibold text-primary">{item.name}</p>
                <p className="text-sm text-muted">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

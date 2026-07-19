import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { benefitIconMap } from "@/components/icons/benefit-icons";

type BenefitItem = { icon: string; title: string; description: string };

export async function BenefitsSection() {
  const t = await getTranslations("Home.benefits");
  const items = t.raw("items") as BenefitItem[];

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = benefitIconMap[item.icon];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-surface-raised p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  {Icon && <Icon size={24} weight="duotone" />}
                </div>
                <h3 className="mt-5 font-display text-lg text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

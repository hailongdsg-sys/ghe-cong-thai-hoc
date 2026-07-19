import { getTranslations } from "next-intl/server";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { ChairIllustration } from "@/components/illustrations/ChairIllustration";
import { buttonStyles } from "@/lib/button-styles";

export async function Hero() {
  const t = await getTranslations("Home.hero");

  const stats = [
    { value: t("statExperienceValue"), label: t("statExperienceLabel") },
    { value: t("statClientsValue"), label: t("statClientsLabel") },
    { value: t("statWarrantyValue"), label: t("statWarrantyLabel") },
  ];

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--color-accent)_0%,_transparent_45%)] opacity-[0.08]"
      />
      <Container className="grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-raised px-4 py-1.5 text-xs font-semibold tracking-wide text-accent uppercase">
            <Sparkle size={14} weight="fill" />
            {t("eyebrow")}
          </p>
          <h1 className="text-balance font-display text-4xl leading-[1.1] text-primary sm:text-5xl lg:text-6xl">
            {t("title")
              .split("\n")
              .map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
          </h1>
          <p className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-muted">
            {t("description")}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/lien-he" className={buttonStyles("primary", "lg")}>
              {t("ctaPrimary")}
            </Link>
            <Link href="/san-pham" className={buttonStyles("secondary", "lg")}>
              {t("ctaSecondary")}
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-border pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl text-primary sm:text-3xl">
                  {stat.value}
                </dd>
                <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md animate-fade-in [animation-delay:150ms]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-[conic-gradient(from_140deg,_var(--color-accent),_transparent_35%)] opacity-20 blur-2xl"
          />
          <ChairIllustration variant="aurora" className="relative w-full" />
        </div>
      </Container>
    </section>
  );
}

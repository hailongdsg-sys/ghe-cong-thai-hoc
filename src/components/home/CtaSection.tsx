import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/lib/button-styles";

export async function CtaSection() {
  const t = await getTranslations("Home.cta");

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center sm:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--color-accent)_0%,_transparent_50%)] opacity-20"
          />
          <h2 className="relative text-balance font-display text-3xl text-surface sm:text-4xl">
            {t("title")}
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-balance text-on-primary-muted sm:text-lg">
            {t("description")}
          </p>
          <Link
            href="/lien-he"
            className={buttonStyles(
              "primary",
              "lg",
              "relative mt-8 !bg-accent !text-on-accent hover:!bg-accent-strong"
            )}
          >
            {t("button")}
          </Link>
        </div>
      </Container>
    </section>
  );
}

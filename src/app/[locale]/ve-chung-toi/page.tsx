import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Heartbeat, HandHeart, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ChairIllustration } from "@/components/illustrations/ChairIllustration";

const valueIcons = [Heartbeat, HandHeart, ShieldCheck];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "About" });
  return {
    title: t("heroTitle"),
    description: t("heroSubtitle"),
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("About");
  const values = t.raw("values") as { title: string; description: string }[];

  return (
    <>
      <section className="bg-surface-alt py-16 sm:py-24">
        <Container>
          <SectionHeading
            level="h1"
            eyebrow={t("heroEyebrow")}
            title={t("heroTitle")}
            subtitle={t("heroSubtitle")}
          />
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-primary sm:text-3xl">
              {t("storyTitle")}
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-primary-soft">
              <p>{t("storyParagraph1")}</p>
              <p>{t("storyParagraph2")}</p>
              <p>{t("storyParagraph3")}</p>
            </div>
          </div>
          <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4">
            <ChairIllustration
              variant="harmony"
              className="col-span-2 rounded-2xl bg-surface-alt p-6"
            />
            <ChairIllustration
              variant="zenith"
              className="rounded-2xl bg-surface-alt p-4"
            />
            <ChairIllustration
              variant="junior"
              className="rounded-2xl bg-surface-alt p-4"
            />
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-center font-display text-2xl text-primary sm:text-3xl">
            {t("valuesTitle")}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {values.map((value, i) => {
              const Icon = valueIcons[i];
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-border bg-surface-raised p-6 text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    {Icon && <Icon size={24} weight="duotone" />}
                  </div>
                  <h3 className="mt-4 font-display text-lg text-primary">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 rounded-3xl bg-primary px-8 py-14 text-center sm:px-16">
          <h2 className="font-display text-2xl text-surface sm:text-3xl">
            {t("showroomTitle")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-on-primary-muted">
            {t("showroomBody")}
          </p>
        </div>
      </Container>
    </>
  );
}

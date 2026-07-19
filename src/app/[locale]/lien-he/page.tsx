import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  MapPin,
  Phone,
  EnvelopeSimple,
  Clock,
  NavigationArrow,
} from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuoteForm } from "@/components/forms/QuoteForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return { title: t("pageTitle"), description: t("pageSubtitle") };
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ "san-pham"?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { "san-pham": productSlug } = await searchParams;

  const t = await getTranslations("Contact");
  const tFooter = await getTranslations("Footer");

  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        level="h1"
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        subtitle={t("pageSubtitle")}
      />

      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 lg:order-2">
          <div className="rounded-2xl border border-border bg-surface-raised p-6">
            <h2 className="font-display text-lg text-primary">
              {t("infoTitle")}
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-accent" />
                <span className="text-primary-soft">{tFooter("address")}</span>
              </li>
              <li className="flex gap-3">
                <Phone size={20} className="mt-0.5 shrink-0 text-accent" />
                <a
                  href={`tel:${tFooter("hotline").replace(/\s/g, "")}`}
                  className="text-primary-soft hover:text-primary"
                >
                  {tFooter("hotline")}
                </a>
              </li>
              <li className="flex gap-3">
                <EnvelopeSimple size={20} className="mt-0.5 shrink-0 text-accent" />
                <a
                  href={`mailto:${tFooter("email")}`}
                  className="text-primary-soft hover:text-primary"
                >
                  {tFooter("email")}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={20} className="mt-0.5 shrink-0 text-accent" />
                <span className="text-primary-soft">{tFooter("hours")}</span>
              </li>
            </ul>
          </div>

          <div
            role="img"
            aria-label={t("mapTitle")}
            className="relative mt-6 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-border bg-surface-alt"
          >
            <svg
              viewBox="0 0 400 300"
              className="absolute inset-0 h-full w-full opacity-40"
              aria-hidden="true"
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <line
                  key={`v${i}`}
                  x1={i * 50}
                  y1={0}
                  x2={i * 50}
                  y2={300}
                  className="stroke-border-strong"
                  strokeWidth={1}
                />
              ))}
              {Array.from({ length: 7 }).map((_, i) => (
                <line
                  key={`h${i}`}
                  x1={0}
                  y1={i * 50}
                  x2={400}
                  y2={i * 50}
                  className="stroke-border-strong"
                  strokeWidth={1}
                />
              ))}
            </svg>
            <div className="relative flex flex-col items-center gap-2 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-surface shadow-lg">
                <MapPin size={22} weight="fill" />
              </span>
              <p className="max-w-[220px] text-sm font-medium text-primary">
                {tFooter("address")}
              </p>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
              >
                <NavigationArrow size={14} weight="fill" />
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 lg:order-1">
          <div className="rounded-2xl border border-border bg-surface-raised p-6 sm:p-8">
            <h2 className="font-display text-lg text-primary">
              {t("formTitle")}
            </h2>
            <div className="mt-6">
              <QuoteForm defaultProductSlug={productSlug} />
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

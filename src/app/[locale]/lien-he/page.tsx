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
  const showrooms = t.raw("showrooms") as { name: string; address: string }[];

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

          <div className="mt-6 rounded-2xl border border-border bg-surface-raised p-6">
            <h2 className="font-display text-lg text-primary">
              {t("mapTitle")}
            </h2>
            <ul className="mt-5 space-y-5">
              {showrooms.map((showroom) => (
                <li key={showroom.name} className="flex gap-3 text-sm">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <MapPin size={18} weight="fill" />
                  </span>
                  <div>
                    <p className="font-medium text-primary">{showroom.name}</p>
                    <p className="mt-0.5 text-primary-soft">{showroom.address}</p>
                    <a
                      href={`https://www.google.com/maps/search/${encodeURIComponent(showroom.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                    >
                      <NavigationArrow size={12} weight="fill" />
                      Google Maps
                    </a>
                  </div>
                </li>
              ))}
            </ul>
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

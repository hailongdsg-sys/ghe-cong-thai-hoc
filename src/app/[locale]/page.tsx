import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaSection } from "@/components/home/CtaSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });

  return {
    title: t("hero.title").replace("\n", " "),
    description: t("hero.description"),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Nội Thất Đông Sài Gòn",
    description:
      "Chuyên tư vấn và cung cấp ghế công thái học cao cấp tại Việt Nam.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "12 Đường Đồng Văn Cống, Phường Cát Lái",
      addressLocality: "TP. Thủ Đức",
      addressRegion: "TP. Hồ Chí Minh",
      addressCountry: "VN",
    },
    telephone: "+84-19-0068-68",
    priceRange: "$$$",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <BenefitsSection />
      <FeaturedProducts />
      <Testimonials />
      <CtaSection />
    </>
  );
}

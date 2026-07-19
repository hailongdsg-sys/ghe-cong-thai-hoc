import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/ui/Container";
import { Link } from "@/i18n/navigation";
import { ProductCard, categoryLabelKey } from "@/components/products/ProductCard";
import { buttonStyles } from "@/lib/button-styles";
import {
  formatVnd,
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllProducts().map((product) => ({ locale, slug: product.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const lang = locale === "en" ? "en" : "vi";

  return {
    title: product.name[lang],
    description: product.description[lang],
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const lang = locale === "en" ? "en" : "vi";
  const currentLocale = await getLocale();
  const t = await getTranslations("ProductDetail");
  const tProducts = await getTranslations("Products");
  const related = getRelatedProducts(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[lang],
    description: product.description[lang],
    category: product.category,
    offers: {
      "@type": "Offer",
      priceCurrency: "VND",
      price: product.priceFromVnd,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="py-16 sm:py-24">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <Link href="/san-pham" className="hover:text-primary">
            {t("breadcrumb")}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-primary">{product.name[lang]}</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface-alt">
            <Image
              src={product.image}
              alt={product.name[lang]}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="object-cover"
            />
          </div>

          <div>
            <span className="inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              {tProducts(categoryLabelKey[product.category])}
            </span>
            <h1 className="mt-4 font-display text-3xl text-primary sm:text-4xl">
              {product.name[lang]}
            </h1>
            <p className="mt-4 leading-relaxed text-primary-soft">
              {product.description[lang]}
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-surface-raised p-6">
              <p className="text-sm text-muted">{t("priceFrom")}</p>
              <p className="font-display text-2xl text-primary">
                {formatVnd(product.priceFromVnd, currentLocale)}
              </p>
            </div>

            <Link
              href={`/lien-he?san-pham=${product.slug}`}
              className={buttonStyles("primary", "lg", "mt-6 w-full sm:w-auto")}
            >
              {t("ctaButton")}
            </Link>

            <div className="mt-10">
              <h2 className="font-display text-xl text-primary">
                {t("benefitsTitle")}
              </h2>
              <ul className="mt-4 space-y-3">
                {product.benefits[lang].map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-primary-soft">
                    <CheckCircle
                      size={20}
                      weight="fill"
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-12">
          <h2 className="font-display text-xl text-primary">
            {t("specsTitle")}
          </h2>
          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {Object.entries(product.specs[lang]).map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between border-b border-border py-3"
              >
                <dt className="text-sm text-muted">{key}</dt>
                <dd className="text-sm font-medium text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-border pt-12">
            <h2 className="font-display text-xl text-primary">
              {t("relatedTitle")}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard
                  key={item.slug}
                  product={item}
                  locale={currentLocale}
                  priceFromLabel={tProducts("priceFrom")}
                  viewDetailsLabel={tProducts("viewDetails")}
                  categoryLabel={tProducts(categoryLabelKey[item.category])}
                />
              ))}
            </div>
          </div>
        )}
      </Container>
    </>
  );
}

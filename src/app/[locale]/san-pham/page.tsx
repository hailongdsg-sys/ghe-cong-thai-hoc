import type { Metadata } from "next";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductFilters } from "@/components/products/ProductFilters";
import { ProductCard, categoryLabelKey } from "@/components/products/ProductCard";
import { getAllProducts, type ProductCategory } from "@/lib/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Products" });
  return {
    title: t("pageTitle"),
    description: t("pageSubtitle"),
  };
}

const validCategories: ProductCategory[] = [
  "office",
  "executive",
  "gaming",
  "student",
];

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const { category } = await searchParams;
  const activeCategory =
    category && validCategories.includes(category as ProductCategory)
      ? (category as ProductCategory)
      : "all";

  const t = await getTranslations("Products");
  const currentLocale = await getLocale();
  const allProducts = getAllProducts();
  const products =
    activeCategory === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading
        level="h1"
        eyebrow={t("pageEyebrow")}
        title={t("pageTitle")}
        subtitle={t("pageSubtitle")}
      />

      <div className="mt-10">
        <ProductFilters active={activeCategory} />
      </div>

      {products.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              locale={currentLocale}
              priceFromLabel={t("priceFrom")}
              viewDetailsLabel={t("viewDetails")}
              categoryLabel={t(categoryLabelKey[product.category])}
            />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-muted">{t("emptyState")}</p>
      )}
    </Container>
  );
}

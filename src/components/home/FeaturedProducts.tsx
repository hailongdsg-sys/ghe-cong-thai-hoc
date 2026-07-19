import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Link } from "@/i18n/navigation";
import { ProductCard, categoryLabelKey } from "@/components/products/ProductCard";
import { getFeaturedProducts } from "@/lib/products";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export async function FeaturedProducts() {
  const locale = await getLocale();
  const t = await getTranslations("Home.featured");
  const tProducts = await getTranslations("Products");
  const products = getFeaturedProducts();

  return (
    <section className="bg-surface-alt py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="max-w-xl"
          />
          <Link
            href="/san-pham"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent sm:flex"
          >
            {t("viewAll")}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              locale={locale}
              priceFromLabel={tProducts("priceFrom")}
              viewDetailsLabel={tProducts("viewDetails")}
              categoryLabel={tProducts(categoryLabelKey[product.category])}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center sm:hidden">
          <Link
            href="/san-pham"
            className="flex items-center gap-1.5 text-sm font-semibold text-primary"
          >
            {t("viewAll")}
            <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

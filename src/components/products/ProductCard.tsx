import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { formatVnd, type Product } from "@/lib/products";

const categoryLabelKey: Record<Product["category"], string> = {
  ergonomic: "filterErgonomic",
  swivel: "filterSwivel",
  executive: "filterExecutive",
};

export function ProductCard({
  product,
  locale,
  priceFromLabel,
  viewDetailsLabel,
  categoryLabel,
}: {
  product: Product;
  locale: string;
  priceFromLabel: string;
  viewDetailsLabel: string;
  categoryLabel: string;
}) {
  const lang = locale === "en" ? "en" : "vi";

  return (
    <Link
      href={`/san-pham/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-raised transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
    >
      <div className="relative aspect-square overflow-hidden bg-surface-alt">
        <Image
          src={product.image}
          alt={product.name[lang]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-surface-raised/90 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
          {categoryLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg text-primary">
          {product.name[lang]}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">
          {product.tagline[lang]}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted">{priceFromLabel}</p>
            <p className="font-semibold text-primary">
              {formatVnd(product.priceFromVnd, locale)}
            </p>
          </div>
          <span className="flex items-center gap-1 text-sm font-medium text-accent">
            {viewDetailsLabel}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export { categoryLabelKey };

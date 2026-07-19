import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ProductCategory } from "@/lib/products";

const filters: { value: ProductCategory | "all"; labelKey: string }[] = [
  { value: "all", labelKey: "filterAll" },
  { value: "office", labelKey: "filterOffice" },
  { value: "executive", labelKey: "filterExecutive" },
  { value: "gaming", labelKey: "filterGaming" },
  { value: "student", labelKey: "filterStudent" },
];

export async function ProductFilters({
  active,
}: {
  active: ProductCategory | "all";
}) {
  const t = await getTranslations("Products");

  return (
    <div
      className="flex flex-wrap justify-center gap-2"
      role="group"
      aria-label={t("pageTitle")}
    >
      {filters.map((filter) => (
        <Link
          key={filter.value}
          href={
            filter.value === "all" ? "/san-pham" : `/san-pham?category=${filter.value}`
          }
          className={cn(
            "min-h-11 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors",
            active === filter.value
              ? "border-primary bg-primary text-surface"
              : "border-border-strong text-primary hover:bg-surface-alt"
          )}
          aria-current={active === filter.value ? "true" : undefined}
        >
          {t(filter.labelKey)}
        </Link>
      ))}
    </div>
  );
}

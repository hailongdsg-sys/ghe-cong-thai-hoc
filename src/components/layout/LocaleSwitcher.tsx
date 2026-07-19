"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-border-strong p-0.5 text-xs font-semibold",
        className
      )}
      role="group"
      aria-label="Language switcher"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => router.replace(pathname, { locale: loc })}
          aria-current={locale === loc ? "true" : undefined}
          className={cn(
            "rounded-full px-3 py-1.5 uppercase transition-colors cursor-pointer",
            locale === loc
              ? "bg-primary text-surface"
              : "text-muted hover:text-primary"
          )}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}

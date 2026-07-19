import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/lib/button-styles";

export default async function LocaleNotFound() {
  const t = await getTranslations("Common");

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="font-display text-7xl text-accent">404</p>
      <h1 className="mt-4 font-display text-2xl text-primary sm:text-3xl">
        {t("notFoundTitle")}
      </h1>
      <p className="mt-3 max-w-md text-muted">{t("notFoundBody")}</p>
      <Link href="/" className={buttonStyles("primary", "lg", "mt-8")}>
        {t("notFoundCta")}
      </Link>
    </Container>
  );
}

import { getTranslations } from "next-intl/server";
import { Phone } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileNav } from "./MobileNav";

export async function Header() {
  const t = await getTranslations("Nav");
  const tFooter = await getTranslations("Footer");

  const links = [
    { href: "/", label: t("home") },
    { href: "/san-pham", label: t("products") },
    { href: "/ve-chung-toi", label: t("about") },
    { href: "/kien-thuc", label: t("blog") },
    { href: "/lien-he", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface/90 backdrop-blur-sm">
      <Container className="flex h-[72px] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-xl font-semibold text-primary"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-surface">
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true">
              <path
                fill="currentColor"
                d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6.17A2.99 2.99 0 0 1 20 13v4a1 1 0 0 1-1 1h-.09A2.5 2.5 0 0 1 14.5 20H9.5a2.5 2.5 0 0 1-4.41-2H5a1 1 0 0 1-1-1v-4a3 3 0 0 1 2-2.83Zm2 1v5h8V5Zm-1 7a1 1 0 0 0-1 1v3h12v-3a1 1 0 0 0-1-1Z"
              />
            </svg>
          </span>
          <span className="leading-none">
            Đông Sài Gòn
            <span className="block text-[0.6rem] font-sans font-medium tracking-[0.2em] text-muted uppercase">
              Ergonomic Living
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Điều hướng chính"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-primary-soft hover:bg-surface-alt hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${tFooter("hotline").replace(/\s/g, "")}`}
            className="flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Phone size={18} weight="fill" className="text-accent" />
            {tFooter("hotline")}
          </a>
          <LocaleSwitcher />
          <Link
            href="/lien-he"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-surface hover:bg-primary-soft"
          >
            {t("getQuote")}
          </Link>
        </div>

        <MobileNav links={links} getQuoteLabel={t("getQuote")} />
      </Container>
    </header>
  );
}

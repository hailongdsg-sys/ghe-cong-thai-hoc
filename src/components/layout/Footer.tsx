import { getTranslations } from "next-intl/server";
import {
  MapPin,
  Phone,
  EnvelopeSimple,
  Clock,
  FacebookLogo,
  InstagramLogo,
  YoutubeLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";

export async function Footer() {
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Nav");

  const year = new Date().getFullYear();

  const quickLinks = [
    { href: "/", label: tNav("home") },
    { href: "/san-pham", label: tNav("products") },
    { href: "/ve-chung-toi", label: tNav("about") },
    { href: "/kien-thuc", label: tNav("blog") },
    { href: "/lien-he", label: tNav("contact") },
  ];

  return (
    <footer className="border-t border-border bg-surface-alt">
      <Container className="grid grid-cols-1 gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-display text-lg font-semibold text-primary">
            Đông Sài Gòn
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            {t("description")}
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { Icon: FacebookLogo, label: "Facebook" },
              { Icon: InstagramLogo, label: "Instagram" },
              { Icon: YoutubeLogo, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-primary hover:bg-surface-raised"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Liên kết nhanh">
          <p className="text-sm font-semibold text-primary">
            {t("quickLinksTitle")}
          </p>
          <ul className="mt-4 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-muted hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-primary">
            {t("supportTitle")}
          </p>
          <ul className="mt-4 space-y-3">
            <li>
              <Link
                href="/chinh-sach-bao-hanh"
                className="text-sm text-muted hover:text-primary"
              >
                {t("warrantyPolicy")}
              </Link>
            </li>
            <li>
              <Link
                href="/chinh-sach-van-chuyen"
                className="text-sm text-muted hover:text-primary"
              >
                {t("shippingPolicy")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-primary">
            {t("contactTitle")}
          </p>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li className="flex gap-2">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>{t("address")}</span>
            </li>
            <li className="flex gap-2">
              <Phone size={18} className="mt-0.5 shrink-0 text-accent" />
              <a href={`tel:${t("hotline").replace(/\s/g, "")}`} className="hover:text-primary">
                {t("hotline")}
              </a>
            </li>
            <li className="flex gap-2">
              <EnvelopeSimple size={18} className="mt-0.5 shrink-0 text-accent" />
              <a href={`mailto:${t("email")}`} className="hover:text-primary">
                {t("email")}
              </a>
            </li>
            <li className="flex gap-2">
              <Clock size={18} className="mt-0.5 shrink-0 text-accent" />
              <span>{t("hours")}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>
            © {year} Nội Thất Đông Sài Gòn. {t("rights")}
          </p>
        </Container>
      </div>
    </footer>
  );
}

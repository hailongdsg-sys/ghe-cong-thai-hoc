"use client";

import { useEffect, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { Link, usePathname } from "@/i18n/navigation";
import { LocaleSwitcher } from "./LocaleSwitcher";

type NavLink = { href: string; label: string };

export function MobileNav({
  links,
  getQuoteLabel,
}: {
  links: NavLink[];
  getQuoteLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        className="flex h-11 w-11 items-center justify-center rounded-full text-primary hover:bg-surface-alt cursor-pointer"
      >
        {open ? <X size={24} /> : <List size={24} />}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 animate-fade-in overflow-y-auto bg-surface px-6 py-8"
        >
          <nav className="flex flex-col gap-1" aria-label="Điều hướng chính (di động)">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-11 rounded-lg px-3 py-3 text-lg font-medium text-primary hover:bg-surface-alt"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-4">
            <Link
              href="/lien-he"
              className="flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-surface"
            >
              {getQuoteLabel}
            </Link>
            <LocaleSwitcher className="self-center" />
          </div>
        </div>
      )}
    </div>
  );
}

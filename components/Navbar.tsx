"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "@/context/translations/TranslationsContext";
import LanguageSelector from "@/components/LanguageSelector";
import { appUrl } from "@/lib/appConfig";

/** A floating pill that stays at the top while the page scrolls under it. */
export default function Navbar({ lang }: { lang: string }) {
  const t = useTranslations("nav");

  const navLinks = [
    { label: t("local"), href: `/${lang}#moneda-local` },
    { label: t("people"), href: `/${lang}#personas` },
    { label: t("how"), href: `/${lang}#empezar` },
    { label: t("beta"), href: `/${lang}#beta` },
  ];

  return (
    <header className="nav-wrap">
      <div className="frame">
        <div className="nav">
          <Link href={`/${lang}`} aria-label={t("home")} className="flex items-center">
            <Image src="/logo-full.svg" alt="Ruma" width={84} height={32} priority className="h-8 w-auto" />
          </Link>

          <nav className="nav__links">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="nav__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav__right">
            <LanguageSelector currentLocale={lang} tone="ink" />
            <a href={appUrl} className="button button--small button--ink">
              {t("open_app")}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "@/context/translations/TranslationsContext";
import LanguageSelector from "@/components/LanguageSelector";
import { appUrl } from "@/lib/appConfig";

/** Logo, language and the call to action, directly on the page. */
export default function Navbar({ lang }: { lang: string }) {
  const t = useTranslations("nav");

  return (
    <header className="nav-wrap">
      <div className="frame">
        <div className="nav">
          <Link href={`/${lang}`} aria-label={t("home")} className="flex items-center">
            <Image src="/logo-full.svg" alt="Ruma" width={84} height={32} priority className="h-8 w-auto" />
          </Link>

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

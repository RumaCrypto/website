"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "@/context/translations/TranslationsContext";
import { betaPromoEnabled } from "@/lib/betaFlag";

export default function Footer({ lang }: { lang: string }) {
  const t = useTranslations("footer");

  const product = [
    { label: t("link_home"), href: `/${lang}` },
    { label: t("link_beta_faq"), href: `/${lang}#beta` },
    ...(betaPromoEnabled ? [{ label: t("link_beta"), href: `/${lang}/beta` }] : []),
  ];
  const legal = [
    { label: t("link_terms"), href: `/${lang}/terminos` },
    { label: t("link_privacy"), href: `/${lang}/privacidad` },
  ];
  const social = [
    { label: "Instagram", href: "https://instagram.com/ruma_latam" },
    { label: "X", href: "https://x.com/ruma_latam" },
    { label: "GitHub", href: "https://github.com/rumacrypto" },
    { label: t("link_contact"), href: "https://t.me/danielarroyoeth" },
  ];

  return (
    <footer className="footer">
      <div className="frame">
        <div className="footer__top">
          <Link href={`/${lang}`} aria-label="Ruma" className="footer__brand">
            <Image src="/logo-full.svg" alt="Ruma" width={84} height={32} className="h-8 w-auto" />
          </Link>

          <nav aria-label={t("product_label")}>
            <p className="footer__heading">{t("product_label")}</p>
            <ul className="footer__links">
              {product.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("legal_label")}>
            <p className="footer__heading">{t("legal_label")}</p>
            <ul className="footer__links">
              {legal.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("links_label")}>
            <p className="footer__heading">{t("links_label")}</p>
            <ul className="footer__links">
              {social.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer__legal">
          <p className="footer__disclaimer">{t("disclaimer")}</p>
          <span>
            © {new Date().getFullYear()} Ruma. {t("rights")}
          </span>
        </div>
      </div>
    </footer>
  );
}

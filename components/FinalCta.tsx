"use client";

/* eslint-disable @next/next/no-img-element */
import { CSSProperties } from "react";
import { useTranslations } from "@/context/translations/TranslationsContext";
import { appUrl } from "@/lib/appConfig";
import Phone from "@/components/Phone";
import AppShot from "@/components/AppShot";

/** The last ask before the footer: a blue banner with the app rising out of it. */
export default function FinalCta({ lang }: { lang: string }) {
  const t = useTranslations("final");

  return (
    <section aria-labelledby="final-title" className="section">
      <div className="frame">
        <div className="final">
          <div className="final__copy">
            <h2 id="final-title" data-reveal className="h2 h2--xl final__title">
              {t("heading")}
            </h2>
            <p data-reveal style={{ "--i": 1 } as CSSProperties} className="lead final__lead">
              {t("text")}
            </p>
            <a data-reveal style={{ "--i": 2 } as CSSProperties} href={appUrl} className="button button--white">
              {t("cta")}
            </a>
          </div>
          <div className="final__visual">
            <img src="/stickers/rumi.svg" alt="" width={168} height={210} loading="lazy" className="final__rumi" />
            <Phone className="final__phone">
              <AppShot name="login" lang={lang} />
            </Phone>
          </div>
        </div>
      </div>
    </section>
  );
}

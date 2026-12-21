"use client";

import { CSSProperties, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useTranslations } from "@/context/translations/TranslationsContext";
import { appUrl } from "@/lib/appConfig";
import { RAILS, type RailCode } from "@/lib/rails";
import Phone from "@/components/Phone";
import AppShot from "@/components/AppShot";

const CYCLE_MS = 2800;

type Recipient = "account" | "miguel" | "aunt" | "grandma" | "mom";

/** What the note beside the phone plays: a withdrawal to yourself, then a payment to someone. */
const ACTIVITY: { to: Recipient; rail: RailCode }[] = [
  { to: "account", rail: "br" },
  { to: "miguel", rail: "co" },
  { to: "account", rail: "ar" },
  { to: "aunt", rail: "pe" },
  { to: "account", rail: "bo" },
  { to: "grandma", rail: "ve" },
  { to: "account", rail: "ec" },
  { to: "mom", rail: "br" },
];

/** Words on the left, the app standing upright on the right. */
export default function Hero({ lang }: { lang: string }) {
  const t = useTranslations("hero");
  const reduce = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The note beside the phone alternates between withdrawals and payments to family and friends
  useEffect(() => {
    if (reduce || !onScreen) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % ACTIVITY.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [reduce, onScreen]);

  const { to, rail } = ACTIVITY[index];
  const own = to === "account";
  const name = t(`to_${to}`);
  const method = RAILS.find((r) => r.code === rail)?.method;

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="hero">
      <div className="frame hero__inner">
        <div className="hero__copy">
          <p data-load style={{ "--d": "80ms" } as CSSProperties} className="beta-pill">
            <span className="beta-pill__tag">{t("beta_tag")}</span>
            {t("beta_text")}
          </p>
          <h1 id="hero-title" className="lines hero__title">
            <span className="line">
              <span data-line style={{ "--i": 0 } as CSSProperties}>
                {t("line_1")}
              </span>
            </span>
            <span className="line">
              <span data-line style={{ "--i": 1 } as CSSProperties}>
                {t("line_2")}
              </span>
            </span>
          </h1>
          <p data-load style={{ "--d": "420ms" } as CSSProperties} className="hero__lead">
            {t("lead")}
          </p>
          <div data-load style={{ "--d": "480ms" } as CSSProperties} className="hero__cta">
            <a href={appUrl} className="button button--ink">
              {t("cta")}
            </a>
            <p className="hero__note">{t("cta_note")}</p>
          </div>
        </div>

        <div data-load style={{ "--d": "300ms" } as CSSProperties} className="hero__visual">
          <Phone className="phone--hero">
            <AppShot name="app-home" lang={lang} priority />
          </Phone>

          <div aria-hidden="true" className="toast">
            <span className="toast__avatar">{own ? t("account_initial") : name.charAt(0)}</span>
            <span key={index} className="toast__text">
              <span className="toast__title">{t(own ? "withdrawn_title" : "sent_title")}</span>
              <span className="toast__sub">
                {name} · {method}
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

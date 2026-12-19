"use client";

/* eslint-disable @next/next/no-img-element */
import { CSSProperties } from "react";
import { useTranslations } from "@/context/translations/TranslationsContext";
import { RAILS } from "@/lib/rails";
import Phone from "@/components/Phone";
import AppShot from "@/components/AppShot";

interface Tile {
  title: string;
  body: string;
}

interface PeopleTile extends Tile {
  alt: string;
  label: string;
  steps: string[];
}

interface SourceLabels {
  wallet: string;
  more: string;
}

/** Every app money can land in, once each. */
const METHODS = Array.from(new Set(RAILS.map((r) => r.method)));

const WalletIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7a2 2 0 0 1 2-2h11v4" />
    <rect x="4" y="7" width="16" height="12" rx="2.5" />
    <circle cx="16" cy="13" r="1.3" fill="currentColor" />
  </svg>
);

const P2PIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 8h13l-3-3M20 16H7l3 3" />
  </svg>
);

const PlusIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

/**
 * Where dollars can come from, as a loose cluster of pills. Each exchange
 * or wallet carries its own logo, unaltered, from public/sources.
 */
function sourceList(labels: SourceLabels) {
  const logo = (name: string) => (
    <span aria-hidden="true" className="source-pill__icon source-pill__icon--plain">
      <img src={`/sources/${name}.svg`} alt="" width={28} height={28} className="source-pill__logo" />
    </span>
  );
  return [
    { key: "p2p", label: "P2P", icon: <span aria-hidden="true" className="source-pill__icon">{P2PIcon}</span> },
    { key: "binance", label: "Binance", icon: logo("binance") },
    { key: "coinbase", label: "Coinbase", icon: logo("coinbase") },
    { key: "metamask", label: "MetaMask", icon: logo("metamask") },
    { key: "app-home", label: labels.wallet, icon: <span aria-hidden="true" className="source-pill__icon">{WalletIcon}</span> },
    { key: "more", label: labels.more, icon: <span aria-hidden="true" className="source-pill__icon source-pill__icon--plain">{PlusIcon}</span> },
  ];
}

/** Stagger slot within a grid row: tiles that arrive together cascade briefly. */
const slot = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Benefits as a bento: a real screen peeking from the first large tile, how
 * dollars become local currency person to person in the second, then where money comes
 * from, self-custody, and the chain Ruma runs on.
 */
export default function Features({ lang }: { lang: string }) {
  const t = useTranslations("features");
  const local = t("local") as Tile;
  const people = t("people") as PeopleTile;
  const custody = t("custody") as Tile;
  const deposit = t("deposit") as Tile;
  const base = t("base") as Tile;
  const sources = sourceList(t("deposit_sources") as SourceLabels);

  return (
    <section id="moneda-local" aria-labelledby="features-title" className="section">
      <div className="frame">
        <div className="section-head section-head--center">
          <h2 id="features-title" data-reveal className="h2 h2--xl">
            {t("heading")}
          </h2>
        </div>

        <div className="bento">
          <article data-reveal style={slot(0)} className="tile tile--large">
            <div className="tile__copy">
              <h3 className="tile__title">{local.title}</h3>
              <p className="tile__body">{local.body}</p>
              <ul className="chips">
                {METHODS.map((m) => (
                  <li key={m} className="chip">
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="tile__visual">
              <Phone className="tile__phone">
                <AppShot name="app-home" lang={lang} />
              </Phone>
            </div>
          </article>

          <article data-reveal style={slot(1)} id="personas" className="tile tile--large tile--people">
            <div className="tile__copy">
              <h3 className="tile__title">{people.title}</h3>
              <p className="tile__body">{people.body}</p>
            </div>
            <div className="people">
              {/* the lettering on the full sticker is in Spanish */}
              <img
                src={lang === "es" ? "/stickers/persona-a-persona.svg" : "/stickers/rumis.svg"}
                alt={people.alt}
                width={217}
                height={lang === "es" ? 226 : 156}
                loading="lazy"
                className="people__sticker"
              />
              <ol aria-label={people.label} className="people__steps">
                {people.steps.map((step, i) => (
                  <li key={step} className="people__step">
                    <span aria-hidden="true" className="people__num">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </article>

          <article data-reveal style={slot(0)} className="tile tile--large tile--deposit">
            <h3 className="tile__title tile__title--center">{deposit.title}</h3>
            <p className="tile__body tile__body--center">{deposit.body}</p>
            <ul className="source-cloud">
              {sources.map((source, i) => (
                <li key={source.key} style={{ "--n": i } as CSSProperties} className="source-pill">
                  {source.icon}
                  {source.label}
                </li>
              ))}
            </ul>
          </article>

          <div className="bento__stack">
            <article data-reveal style={slot(1)} className="tile tile--small tile--row">
              <div>
                <h3 className="tile__title">{custody.title}</h3>
                <p className="tile__body">{custody.body}</p>
              </div>
              <div aria-hidden="true" className="tile__art tile__art--side">
                <svg viewBox="0 0 120 120" className="lock">
                  <path d="M38 54V40a22 22 0 0 1 44 0v14" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
                  <rect x="24" y="52" width="72" height="56" rx="16" fill="currentColor" />
                  <circle cx="60" cy="76" r="7" fill="#ffffff" />
                  <path d="M60 80v12" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>
            </article>

            <article data-reveal style={slot(2)} className="tile tile--small tile--row tile--base">
              <div>
                <h3 className="tile__title">{base.title}</h3>
                <p className="tile__body">{base.body}</p>
              </div>
              <div className="tile__art tile__art--side">
                <img src="/partners/base.svg" alt="Base" width={150} height={40} className="tile__base-logo" />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

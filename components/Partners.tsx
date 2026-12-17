"use client";

import Image from "next/image";
import { useTranslations } from "@/context/translations/TranslationsContext";

const partners = [
  { name: "Privy", src: "/partners/privy.svg", width: 160, height: 40 },
  { name: "P2P.ME", src: "/partners/p2pme.svg", width: 150, height: 40 },
  { name: "Base", src: "/partners/base.svg", width: 150, height: 40 },
  { name: "Reclaim Protocol", src: "/partners/reclaim.png", width: 180, height: 40 },
  { name: "Aurora Intents", src: "/partners/aurora.svg", width: 334, height: 40 },
];

/**
 * A slow, endless strip of logos. The list is drawn twice so the loop has
 * no seam; the copy is hidden from assistive tech. With reduced motion the
 * strip stands still and wraps.
 */
export default function Partners() {
  const t = useTranslations("partners");

  return (
    <section aria-labelledby="partners-title" className="section partners">
      <h2 id="partners-title" className="partners__lead">
        {t("lead")}
      </h2>
      <div className="marquee">
        <div className="marquee__track">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="marquee__list">
              {[...partners, ...partners].map((p, i) => (
                <li key={`${p.name}-${i}`} className="marquee__item">
                  <Image src={p.src} alt={copy === 1 || i >= partners.length ? "" : p.name} width={p.width} height={p.height} className="marquee__logo" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

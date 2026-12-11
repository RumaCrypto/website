import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import Simplicity from "@/components/Simplicity";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import BetaFaq from "@/components/BetaFaq";
import WaitlistCTA from "@/components/WaitlistCTA";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <>
      <Navbar lang={lang} />
      <main>
        <Hero lang={lang} />
        <Partners />
        <Simplicity />
        <Features lang={lang} />
        <HowItWorks lang={lang} />
        <BetaFaq />
        <WaitlistCTA lang={lang} />
        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
      <RevealObserver />
    </>
  );
}

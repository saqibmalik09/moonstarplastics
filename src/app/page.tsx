import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { AtAGlance } from "@/components/AtAGlance";
import { About } from "@/components/About";
import { Products } from "@/components/Products";
import { Sizes } from "@/components/Sizes";
import { Industries } from "@/components/Industries";
import { HowToOrder } from "@/components/HowToOrder";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { StickyActions } from "@/components/StickyActions";
import { Schema } from "@/components/Schema";

export default function HomePage() {
  return (
    <>
      <Schema />
      <TopBar />
      <main id="main">
        <Hero />
        <AtAGlance />
        <About />
        <Products />
        <Sizes />
        <Industries />
        <HowToOrder />
        <Reviews />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyActions />
    </>
  );
}

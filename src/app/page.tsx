import type { Metadata } from "next";
import { business } from "@/config/business";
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
import { SiteFrame } from "@/components/SiteFrame";

const TITLE = "Buy Bulk Polythene Bags in Pakistan";
const DESCRIPTION = `Moonstar Plastics manufactures polythene bags in bulk at factories in Rahim Yar Khan and Karachi. Wholesale shopper bags by weight, any size or colour, logo printing. WhatsApp ${business.phoneDisplay}.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <SiteFrame
      includeFaq
      pagePath="/"
      pageTitle={`${TITLE} | ${business.brand}`}
      pageDescription={DESCRIPTION}
    >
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
    </SiteFrame>
  );
}

import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Schema } from "@/components/Schema";
import { StickyActions } from "@/components/StickyActions";
import { TopBar } from "@/components/TopBar";

export function SiteFrame({
  children,
  pageTitle,
  pagePath = "/",
  pageDescription,
  includeFaq = false,
}: {
  children: ReactNode;
  pageTitle?: string;
  pagePath?: string;
  pageDescription?: string;
  includeFaq?: boolean;
}) {
  return (
    <>
      <Schema
        pageTitle={pageTitle}
        pagePath={pagePath}
        pageDescription={pageDescription}
        includeFaq={includeFaq}
      />
      <TopBar />
      <main id="main">{children}</main>
      <Footer />
      <StickyActions />
    </>
  );
}

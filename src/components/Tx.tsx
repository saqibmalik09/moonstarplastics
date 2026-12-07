import type { ReactNode } from "react";
import { waLink } from "@/config/business";
import { waDefault } from "@/i18n/copy";

/** Renders both languages; CSS shows the one matching html[data-lang]. */
export function Tx({
  en,
  ur,
  className = "",
}: {
  en: string;
  ur: string;
  className?: string;
}) {
  return (
    <>
      <span lang="ur" dir="auto" className={`i18n-ur ${className}`.trim()}>
        {ur}
      </span>
      <span lang="en" className={`i18n-en ${className}`.trim()}>
        {en}
      </span>
    </>
  );
}

/** Two WhatsApp anchors — the hidden language is display:none, so the tap target is always the right prefill. */
export function WaPair({
  className,
  enMsg = waDefault.en,
  urMsg = waDefault.ur,
  enLabel,
  urLabel,
  ariaEn,
  ariaUr,
}: {
  className: string;
  enMsg?: string;
  urMsg?: string;
  enLabel: ReactNode;
  urLabel: ReactNode;
  ariaEn?: string;
  ariaUr?: string;
}) {
  return (
    <>
      <a
        href={waLink(urMsg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaUr}
        className={`i18n-ur ${className}`}
      >
        {urLabel}
      </a>
      <a
        href={waLink(enMsg)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaEn}
        className={`i18n-en ${className}`}
      >
        {enLabel}
      </a>
    </>
  );
}

import type { ReactNode } from "react";
import { DEFAULT_WA_MESSAGE, waLink } from "@/config/business";
import { WhatsAppIcon } from "@/components/icons";

/** Shared page gutter — keeps every section optically aligned. */
export const SHELL = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";

const BUTTON_BASE =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[0.975rem] font-semibold " +
  "transition-[background-color,box-shadow,transform] duration-150 active:translate-y-px";

export const buttonStyles = {
  whatsapp: `${BUTTON_BASE} bg-wa text-white shadow-[0_6px_18px_-6px_rgb(37_211_102/0.7)] hover:bg-wa-dark`,
  primary: `${BUTTON_BASE} bg-brand-700 text-white shadow-[0_6px_18px_-8px_rgb(16_47_92/0.8)] hover:bg-brand-800`,
  outline: `${BUTTON_BASE} border-2 border-brand-200 bg-white text-brand-800 hover:border-brand-400 hover:bg-brand-50`,
  ghost: `${BUTTON_BASE} text-brand-700 hover:bg-brand-50`,
} as const;

type WhatsAppButtonProps = {
  /** Pre-filled WhatsApp text so you know what the enquiry is about. */
  message?: string;
  children?: ReactNode;
  variant?: keyof typeof buttonStyles;
  className?: string;
  /** Accessible label when the visible text is short. */
  label?: string;
};

export function WhatsAppButton({
  message = DEFAULT_WA_MESSAGE,
  children = "Get bulk quote on WhatsApp",
  variant = "whatsapp",
  className = "",
  label,
}: WhatsAppButtonProps) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ?? (typeof children === "string" ? `${children} — opens WhatsApp` : undefined)}
      className={`${buttonStyles[variant]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" />
      <span>{children}</span>
    </a>
  );
}

type SectionProps = {
  id?: string;
  tone?: "white" | "surface" | "brand";
  className?: string;
  children: ReactNode;
  /** `aria-labelledby` target id. */
  labelledBy?: string;
};

const TONES = {
  white: "bg-white",
  surface: "bg-surface",
  brand: "bg-brand-950 text-brand-100",
} as const;

export function Section({ id, tone = "white", className = "", children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-24 py-14 sm:py-18 lg:py-22 ${TONES[tone]} ${className}`}
    >
      <div className={SHELL}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
      <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden="true" />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  id: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  level?: 2 | 3;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "left",
  level = 2,
}: SectionHeadingProps) {
  const Tag = level === 2 ? "h2" : "h3";
  return (
    <header className={align === "center" ? "mx-auto mb-10 max-w-3xl text-center" : "mb-10 max-w-3xl"}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Tag id={id} className="text-[1.65rem] leading-tight sm:text-[2.1rem] lg:text-[2.35rem]">
        {title}
      </Tag>
      {intro ? <p className="mt-4 text-[1.0625rem] leading-relaxed text-body">{intro}</p> : null}
    </header>
  );
}

export function Card({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-card transition-shadow duration-200 hover:shadow-card-hover sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function IconBubble({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "accent" }) {
  const toneClass =
    tone === "accent" ? "bg-accent-50 text-accent-700" : "bg-brand-50 text-brand-700";
  return (
    <span
      className={`mb-4 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${toneClass}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

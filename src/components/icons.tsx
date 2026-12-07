/**
 * Inline SVG icons — no icon library, no extra network request, no JS.
 * Every icon inherits `currentColor` so it matches the surrounding text.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Line(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

function Solid(props: IconProps) {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props} />;
}

/* ------------------------------------------------------------------ brands */

export const WhatsAppIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01Zm-7.01 15.24a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.19-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.68.83-.83 1-.15.17-.3.19-.56.06-.25-.12-1.07-.39-2.04-1.26-.76-.68-1.26-1.53-1.41-1.78-.15-.25-.02-.39.11-.51.11-.11.25-.3.37-.44.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.42h-.46c-.17 0-.42.06-.64.3-.23.25-.86.85-.86 2.07s.89 2.39 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.44-.59 1.65-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.47-.28Z" />
  </Solid>
);

export const FacebookIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.9h2.78l-.45 2.91h-2.33V22c4.78-.79 8.43-4.94 8.43-9.94Z" />
  </Solid>
);

export const InstagramIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.42.47.65.25 1.2.59 1.75 1.14.55.55.89 1.1 1.14 1.75.25.63.42 1.36.47 2.42.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.42a4.8 4.8 0 0 1-1.14 1.75 4.8 4.8 0 0 1-1.75 1.14c-.63.25-1.36.42-2.42.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.42-.47a4.8 4.8 0 0 1-1.75-1.14 4.8 4.8 0 0 1-1.14-1.75c-.25-.63-.42-1.36-.47-2.42C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.42.25-.65.59-1.2 1.14-1.75A4.8 4.8 0 0 1 5.42 2.57c.63-.25 1.36-.42 2.42-.47C8.94 2.01 9.28 2 12 2Zm0 1.8c-2.67 0-2.99.01-4.04.06-.97.04-1.5.2-1.85.34-.46.18-.8.4-1.15.75-.35.35-.57.69-.75 1.15-.14.35-.3.88-.34 1.85-.05 1.05-.06 1.37-.06 4.04s.01 2.99.06 4.04c.04.97.2 1.5.34 1.85.18.46.4.8.75 1.15.35.35.69.57 1.15.75.35.14.88.3 1.85.34 1.05.05 1.37.06 4.04.06s2.99-.01 4.04-.06c.97-.04 1.5-.2 1.85-.34.46-.18.8-.4 1.15-.75.35-.35.57-.69.75-1.15.14-.35.3-.88.34-1.85.05-1.05.06-1.37.06-4.04s-.01-2.99-.06-4.04c-.04-.97-.2-1.5-.34-1.85a3 3 0 0 0-.75-1.15 3 3 0 0 0-1.15-.75c-.35-.14-.88-.3-1.85-.34-1.05-.05-1.37-.06-4.04-.06Zm0 3.06a5.14 5.14 0 1 1 0 10.28 5.14 5.14 0 0 1 0-10.28Zm0 1.8a3.34 3.34 0 1 0 0 6.68 3.34 3.34 0 0 0 0-6.68Zm5.34-3.26a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
  </Solid>
);

export const TikTokIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M16.9 2h-3.2v13.2a2.5 2.5 0 1 1-2.5-2.5c.24 0 .47.03.69.1V9.5a5.9 5.9 0 0 0-.69-.04 6.04 6.04 0 1 0 6.04 6.04V8.86a7.2 7.2 0 0 0 4.06 1.27V6.93a4.1 4.1 0 0 1-4.06-3.56V2h-.34Z" />
  </Solid>
);

export const YouTubeIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M21.6 7.2a2.52 2.52 0 0 0-1.78-1.78C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.52 2.52 0 0 0 2.4 7.2C2 8.77 2 12 2 12s0 3.23.4 4.8a2.52 2.52 0 0 0 1.78 1.78C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.52 2.52 0 0 0 1.78-1.78C22 15.23 22 12 22 12s0-3.23-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
  </Solid>
);

export const LinkedInIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05A4.17 4.17 0 0 1 17.6 8.7c3 0 3.4 1.86 3.4 4.44V21h-4v-6.56c0-1.56-.3-2.77-1.9-2.77-1.56 0-1.9 1.16-1.9 2.7V21h-3.2V9Z" />
  </Solid>
);

/* ------------------------------------------------------------------- utility */

export const PhoneIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4.5 3h3l1.5 4-2 1.2a12.5 12.5 0 0 0 5.8 5.8L14 12l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3Z" />
  </Line>
);

export const MailIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </Line>
);

export const PinIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 21.5s7-6.1 7-11.2A7 7 0 0 0 5 10.3c0 5.1 7 11.2 7 11.2Z" />
    <circle cx="12" cy="10" r="2.6" />
  </Line>
);

export const ClockIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V12l3.2 2" />
  </Line>
);

export const FactoryIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3 20.5h18M4 20.5V10l5 3V10l5 3V6.5l6 3.5v10.5" />
    <path d="M7.5 17h1.5M12 17h1.5M16.5 17H18" />
  </Line>
);

export const CalendarIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </Line>
);

export const ShieldIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 2.8 20 6v6.1c0 4.5-3.3 7.9-8 9.1-4.7-1.2-8-4.6-8-9.1V6l8-3.2Z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </Line>
);

export const PaletteIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-.9 2-1.9 0-1.5-1.3-1.9-1.3-3 0-.8.7-1.4 1.6-1.4h1.6A5.1 5.1 0 0 0 21 9.6C21 5.9 17 3 12 3Z" />
    <circle cx="8" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="7.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="7" cy="13.5" r="1.1" fill="currentColor" stroke="none" />
  </Line>
);

export const TruckIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M2.5 6.5h10v9h-10zM12.5 10h4l3 3v2.5h-7z" />
    <circle cx="6.5" cy="18" r="1.9" />
    <circle cx="17" cy="18" r="1.9" />
  </Line>
);

export const ChatIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M21 11.5a7.5 7.5 0 0 1-10.9 6.7L4 20l1.4-4.5A7.5 7.5 0 1 1 21 11.5Z" />
  </Line>
);

export const CheckIcon = (p: IconProps) => (
  <Line {...p} strokeWidth={2.4}>
    <path d="m4.5 12.5 5 5 10-11" />
  </Line>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5" />
  </Line>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <Line {...p} strokeWidth={2.2}>
    <path d="M14.5 5 8 12l6.5 7" />
  </Line>
);

export const ChevronRightIcon = (p: IconProps) => (
  <Line {...p} strokeWidth={2.2}>
    <path d="M9.5 5 16 12l-6.5 7" />
  </Line>
);

export const ChevronDownIcon = (p: IconProps) => (
  <Line {...p} strokeWidth={2.2}>
    <path d="m5 9 7 6.5L19 9" />
  </Line>
);

export const ScaleIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 3.5v16M7 19.5h10M6 7.5h12" />
    <path d="M6 7.5 3 14h6zM18 7.5 15 14h6z" />
  </Line>
);

export const RulerIcon = (p: IconProps) => (
  <Line {...p}>
    <rect x="2.5" y="8" width="19" height="8" rx="1.8" />
    <path d="M7 8v3M11 8v3M15 8v3M19 8v3" />
  </Line>
);

export const DropletIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M12 2.8c3.2 3.6 6 6.4 6 9.9a6 6 0 0 1-12 0c0-3.5 2.8-6.3 6-9.9Z" />
  </Line>
);

export const BoxesIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M3.5 8.5 12 4.5l8.5 4L12 12.5z" />
    <path d="M3.5 8.5v7L12 19.5l8.5-4v-7M12 12.5v7" />
  </Line>
);

export const GlobeIcon = (p: IconProps) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
  </Line>
);

export const QuoteIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="M9.1 6.5c-3 1.4-4.6 3.9-4.6 7.1 0 2.4 1.4 4 3.4 4 1.8 0 3.1-1.3 3.1-3 0-1.7-1.2-2.9-2.8-2.9h-.5c.2-1.3 1.1-2.4 2.6-3.3l-1.2-1.9Zm8.4 0c-3 1.4-4.6 3.9-4.6 7.1 0 2.4 1.4 4 3.4 4 1.8 0 3.1-1.3 3.1-3 0-1.7-1.2-2.9-2.8-2.9h-.5c.2-1.3 1.1-2.4 2.6-3.3l-1.2-1.9Z" />
  </Solid>
);

export const StarIcon = (p: IconProps) => (
  <Solid {...p}>
    <path d="m12 3.6 2.6 5.3 5.9.86-4.25 4.15 1 5.87L12 17l-5.25 2.74 1-5.87L3.5 9.76l5.9-.86L12 3.6Z" />
  </Solid>
);

export const PrinterIcon = (p: IconProps) => (
  <Line {...p}>
    <path d="M7 8.5V3.5h10v5" />
    <rect x="3" y="8.5" width="18" height="7.5" rx="2" />
    <path d="M7 13h10v7.5H7z" />
    <path d="M9.5 16h5M9.5 18.2h3" />
  </Line>
);

export const ImagePlaceholderIcon = (p: IconProps) => (
  <Line {...p} strokeWidth={1.4}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <circle cx="8.5" cy="10" r="1.6" />
    <path d="m3.5 17.5 5-4.5 4 3.5 3-2.5 5 4" />
  </Line>
);

/* Trust-point icon lookup — keys match `trustPoints[].icon` in business.ts */
export const trustIcons = {
  factory: FactoryIcon,
  printer: PrinterIcon,
  calendar: CalendarIcon,
  shield: ShieldIcon,
  palette: PaletteIcon,
  truck: TruckIcon,
  chat: ChatIcon,
} as const;

/* Product-card icon lookup — keys match `products[].slug` in business.ts */
export const productIcons = {
  "shoppers-by-weight": ScaleIcon,
  printed: PrinterIcon,
  "custom-size": RulerIcon,
  "custom-colour": PaletteIcon,
  "liquid-grade": DropletIcon,
  "bulk-wholesale": BoxesIcon,
} as const;

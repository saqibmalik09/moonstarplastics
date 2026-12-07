/** Inline crescent-and-star mark — renders with the HTML, so there is no logo
 *  image to download. The mask carves the crescent out of a solid circle. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="moonstar-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2e6fd8" />
          <stop offset="100%" stopColor="#0a1f3d" />
        </linearGradient>
        <mask id="moonstar-crescent">
          <rect width="40" height="40" fill="black" />
          <circle cx="18.5" cy="19.5" r="11" fill="white" />
          <circle cx="25.5" cy="14.5" r="10" fill="black" />
        </mask>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#moonstar-bg)" />
      <rect width="40" height="40" fill="#ffffff" mask="url(#moonstar-crescent)" />
      <g transform="translate(19.6 19.2) scale(0.56)">
        <path
          d="m12 3.6 2.6 5.3 5.9.86-4.25 4.15 1 5.87L12 17l-5.25 2.74 1-5.87L3.5 9.76l5.9-.86L12 3.6Z"
          fill="#f9b335"
        />
      </g>
    </svg>
  );
}

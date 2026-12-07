import Link from "next/link";
import { business, waLink } from "@/config/business";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
      <LogoMark className="h-14 w-14" />
      <h1 className="mt-6 text-2xl sm:text-3xl">Page not found</h1>
      <p className="mt-3 max-w-md text-[1.0625rem] text-body">
        That link does not exist on the {business.brand} website. Go back to the homepage, or message
        us directly for a bulk shopper bag quote.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonStyles.primary}>
          Back to homepage
        </Link>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles.whatsapp}
        >
          <WhatsAppIcon className="h-5 w-5" />
          WhatsApp {business.phoneDisplay}
        </a>
      </div>
    </main>
  );
}

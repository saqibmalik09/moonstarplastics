import Link from "next/link";
import { business } from "@/config/business";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center">
      <LogoMark className="h-14 w-14" />
      <h1 className="mt-6 text-2xl sm:text-3xl">
        <Tx en="Page not found" ur="صفحہ نہیں ملا" />
      </h1>
      <p className="mt-3 max-w-md text-[1.0625rem] text-body">
        <Tx
          en={`That link does not exist on the ${business.brand} website. Go back to the homepage, or message us directly for a bulk shopper bag quote.`}
          ur={`یہ لنک ${business.brand} کی ویب سائٹ پر نہیں ہے۔ ہوم پیج کھولیں، یا واٹس ایپ پر ریٹ پوچھیں۔`}
        />
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className={buttonStyles.primary}>
          <Tx en="Back to homepage" ur="ہوم پیج" />
        </Link>
        <WaPair
          className={buttonStyles.whatsapp}
          urLabel={
            <>
              <WhatsAppIcon className="h-5 w-5" />
              واٹس ایپ {business.phoneDisplay}
            </>
          }
          enLabel={
            <>
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp {business.phoneDisplay}
            </>
          }
        />
      </div>
    </main>
  );
}

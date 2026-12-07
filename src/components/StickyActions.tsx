import { business } from "@/config/business";
import { PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";

/**
 * Mobile: a fixed two-button action bar at the bottom (call / WhatsApp).
 * Desktop: a floating WhatsApp button bottom-right.
 * Both are plain anchors — no JavaScript, always tappable.
 */
export function StickyActions() {
  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm lg:hidden"
        role="region"
        aria-label={`Contact ${business.brand}`}
      >
        <div className="grid grid-cols-2 gap-2 p-2">
          <a
            href={`tel:${business.phoneHref}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-brand-200 bg-white text-[0.95rem] font-bold text-brand-800"
          >
            <PhoneIcon className="h-5 w-5" />
            <Tx en="Call now" ur="کال کریں" />
          </a>
          <WaPair
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-wa text-[0.95rem] font-bold text-white"
            urLabel={
              <>
                <WhatsAppIcon className="h-5 w-5" />
                واٹس ایپ
              </>
            }
            enLabel={
              <>
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp
              </>
            }
          />
        </div>
      </div>

      <WaPair
        ariaUr={`${business.brand} واٹس ایپ`}
        ariaEn={`Chat with ${business.brand} on WhatsApp`}
        className="fixed right-7 bottom-7 z-50 hidden h-14 items-center gap-3 rounded-full bg-wa pr-5 pl-4 font-bold text-white shadow-[0_12px_28px_-8px_rgb(37_211_102/0.8)] transition-colors hover:bg-wa-dark lg:inline-flex"
        urLabel={
          <>
            <WhatsAppIcon className="h-7 w-7" />
            <span className="text-[0.95rem]">واٹس ایپ</span>
          </>
        }
        enLabel={
          <>
            <WhatsAppIcon className="h-7 w-7" />
            <span className="text-[0.95rem]">Chat on WhatsApp</span>
          </>
        }
      />
    </>
  );
}

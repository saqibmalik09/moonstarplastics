import { business } from "@/config/business";
import { ChatIcon, GlobeIcon, MailIcon, ShieldIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { Section, SectionHeading, buttonStyles } from "@/components/ui";

const STEPS = [
  {
    icon: ChatIcon,
    titleEn: "Message us on WhatsApp",
    titleUr: "واٹس ایپ پر پیغام",
    bodyEn: "Send the size, the colour and the quantity you need. A photo or a sample bag helps us match it exactly.",
    bodyUr: "سائز، رنگ اور مقدار بھیجیں۔ فوٹو یا نمونہ بیگ سے میل بیٹھ جاتا ہے۔",
  },
  {
    icon: ShieldIcon,
    titleEn: "We confirm the quote and production time",
    titleUr: "ریٹ اور وقت لکھ کر بتاتے ہیں",
    bodyEn: "You get the rate per kilogram and what we can produce, in writing, before anything starts.",
    bodyUr: "فی کلو ریٹ اور کیا بن سکتا ہے، کام شروع ہونے سے پہلے لکھ کر ملتا ہے۔",
  },
  {
    icon: TruckIcon,
    titleEn: "Bulk delivery across Pakistan",
    titleUr: "پورے پاکستان ڈیلیوری",
    bodyEn: "Your lot is produced, packed by weight and dispatched to your city. Repeat orders get a standing schedule.",
    bodyUr: "مال وزن کے حساب سے پیک ہو کر آپ کے شہر پہنچتا ہے۔ باقاعدہ آرڈر کی ٹائمنگ فکس ہو جاتی ہے۔",
  },
];

export function HowToOrder() {
  return (
    <Section id="order" tone="surface" labelledBy="order-heading">
      <SectionHeading
        id="order-heading"
        eyebrow={<Tx en="How to order" ur="آرڈر کیسے کریں" />}
        title={
          <Tx
            en="Three steps from enquiry to delivered bulk order"
            ur="پوچھیں، ریٹ لیں، مال پہنچے — تین قدم"
          />
        }
        intro={
          <Tx
            en="There is no form to fill and no sales agent in between. You talk to the factory directly."
            ur="کوئی فارم نہیں، کوئی ایجنٹ نہیں۔ سیدھا فیکٹری سے بات۔"
          />
        }
      />

      <ol className="grid gap-5 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, titleEn, titleUr, bodyEn, bodyUr }, i) => (
          <li
            key={titleEn}
            className="relative flex flex-col rounded-card border border-line bg-white p-5 shadow-card sm:p-6"
          >
            <span className="absolute -top-3 left-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 font-display text-sm font-bold text-white">
              {i + 1}
            </span>
            <Icon className="mt-3 mb-3 h-8 w-8 text-brand-600" />
            <h3 className="text-[1.0625rem] font-bold">
              <Tx en={titleEn} ur={titleUr} />
            </h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">
              <Tx en={bodyEn} ur={bodyUr} />
            </p>
          </li>
        ))}
      </ol>

      {business.exportEnquiries ? (
        <div className="mt-8 grid items-center gap-6 rounded-xl2 border border-brand-100 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="flex items-center gap-2.5 text-[1.15rem] font-bold">
              <GlobeIcon className="h-6 w-6 text-accent-600" />
              <Tx en="Buying from outside Pakistan?" ur="پاکستان سے باہر سے خریدنا ہے؟" />
            </h3>
            <p className="mt-2 max-w-2xl text-[0.975rem] leading-relaxed text-body">
              <Tx
                en="Export enquiries are welcome. Share your destination country, the bag specification, the colours and your expected quantity. We discuss samples and agree the specification in writing before any bulk production begins — so you can verify us on a small order first."
                ur="ایکسپورٹ انکوائری خوش آمدید۔ ملک، سائز، رنگ اور مقدار بتائیں۔ پہلے نمونہ اور لکھت میں سپیس فکس، پھر تھوک۔"
              />
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <WaPair
              enMsg={`Hello ${business.brand}, I am an international buyer interested in polythene shopper bags. My country and requirement: `}
              urMsg={`السلام علیکم ${business.brand}، میں بیرون ملک سے شاپر بیگز لینا چاہتا ہوں۔ ملک اور ضرورت:`}
              className={`${buttonStyles.whatsapp} whitespace-nowrap`}
              urLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5" />
                  ایکسپورٹ انکوائری
                </>
              }
              enLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5" />
                  Export enquiry
                </>
              }
            />
            <a
              href={`mailto:${business.email}?subject=${encodeURIComponent("Export enquiry — polythene shopper bags")}`}
              className={`${buttonStyles.outline} whitespace-nowrap`}
            >
              <MailIcon className="h-5 w-5" />
              <Tx en="Email us" ur="ای میل" />
            </a>
          </div>
        </div>
      ) : null}
    </Section>
  );
}

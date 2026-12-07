import { business, faqs } from "@/config/business";
import { ChevronDownIcon, WhatsAppIcon } from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { Section, SectionHeading, buttonStyles } from "@/components/ui";

/**
 * Native <details>/<summary>, so the accordion works with zero JavaScript and
 * every answer is present in the HTML for Google and for AI crawlers.
 * Answers here must stay identical to the FAQPage JSON-LD.
 */
export function Faq() {
  return (
    <Section id="faq" tone="surface" labelledBy="faq-heading">
      <SectionHeading
        id="faq-heading"
        eyebrow={<Tx en="Questions & answers" ur="سوالات" />}
        title={
          <Tx
            en="Polythene shopper bag questions, answered"
            ur="شاپر بیگز کے عام سوالات"
          />
        }
        intro={
          <Tx
            en="The things buyers ask us most often on WhatsApp. If your question is not here, just ask — we answer from the factory."
            ur="خریدار واٹس ایپ پر یہی پوچھتے ہیں۔ اگر سوال یہاں نہیں، فیکٹری سے پوچھ لیں۔"
          />
        }
      />

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
        <ul className="space-y-3">
          {faqs.map((faq, i) => (
            <li key={faq.q}>
              <details
                className="group rounded-card border border-line bg-white px-5 shadow-card open:border-brand-200"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-[1rem] font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                  <h3 className="text-[1rem] font-bold">{faq.q}</h3>
                  <ChevronDownIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="pb-5 text-[0.9375rem] leading-relaxed text-body">{faq.a}</p>
              </details>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-xl2 border border-brand-100 bg-white p-6 shadow-card">
            <h3 className="text-[1.15rem] font-bold">
              <Tx en="Still deciding?" ur="ابھی سوچ رہے ہیں؟" />
            </h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-body">
              <Tx
                en="Send us a photo of the bag you use now, or just the size, colour and the name you want printed. We will tell you straight away whether we can make it, and what the current rate is."
                ur="استعمال ہونے والا بیگ، سائز، رنگ یا پرنٹ کا نام بھیجیں۔ فوری بتائیں گے بن سکتا ہے یا نہیں، اور آج کا ریٹ کیا ہے۔"
              />
            </p>
            <WaPair
              enMsg={`Assalam o Alaikum ${business.brand}, mujhe shopper bags ke baare mein poochna hai. Meri requirement: `}
              urMsg={`السلام علیکم ${business.brand}، شاپر بیگز کے بارے میں پوچھنا ہے۔ میری ضرورت:`}
              className={`${buttonStyles.whatsapp} mt-5 w-full`}
              urLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5" />
                  واٹس ایپ پر پوچھیں
                </>
              }
              enLabel={
                <>
                  <WhatsAppIcon className="h-5 w-5" />
                  Ask on WhatsApp
                </>
              }
            />
            <p className="mt-3 text-center text-[0.8rem] text-muted">
              <Tx en="Replies come from the factory, 24/7." ur="جواب فیکٹری سے آتا ہے، چوبیس گھنٹے۔" />
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

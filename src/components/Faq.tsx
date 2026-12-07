import { business, faqs, waLink } from "@/config/business";
import { ChevronDownIcon, WhatsAppIcon } from "@/components/icons";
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
        eyebrow="Questions & answers"
        title="Polythene shopper bag questions, answered"
        intro="The things buyers ask us most often on WhatsApp. If your question is not here, just ask — we answer from the factory."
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
            <h3 className="text-[1.15rem] font-bold">Still deciding?</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-body">
              Send us a photo of the bag you use now, or just the size, colour and the name you want
              printed. We will tell you straight away whether we can make it, and what the current
              rate is.
            </p>
            <a
              href={waLink(
                `Assalam o Alaikum ${business.brand}, mujhe shopper bags ke baare mein poochna hai. Meri requirement: `
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.whatsapp} mt-5 w-full`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Ask on WhatsApp
            </a>
            <p className="mt-3 text-center text-[0.8rem] text-muted">
              Replies come from the factory, 24/7.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}

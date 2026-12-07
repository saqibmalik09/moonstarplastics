import { customerTypes } from "@/config/business";
import { CheckIcon } from "@/components/icons";
import { Tx } from "@/components/Tx";
import { Section, SectionHeading } from "@/components/ui";

export function Industries() {
  return (
    <Section id="customers" labelledBy="customers-heading">
      <SectionHeading
        id="customers-heading"
        eyebrow={<Tx en="Who we supply" ur="کسے سپلائی" />}
        title={
          <Tx
            en="Businesses that order polythene shopper bags from us"
            ur="جو کاروبار ہم سے شاپر بیگز لیتے ہیں"
          />
        }
        intro={
          <Tx
            en="If your business hands a bag to a customer, we can make that bag. These are the buyers we produce for most often."
            ur="اگر آپ گاہک کو بیگ دیتے ہیں تو ہم وہ بیگ بنا سکتے ہیں۔ یہ وہ خریدار ہیں جن کے لیے ہم زیادہ بناتے ہیں۔"
          />
        }
      />

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {customerTypes.map((type) => (
          <li
            key={type}
            className="flex items-center gap-3 rounded-card border border-line bg-white px-4 py-3.5 text-[0.95rem] font-semibold text-ink-soft shadow-card"
          >
            <span
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50"
              aria-hidden="true"
            >
              <CheckIcon className="h-4 w-4 text-brand-700" />
            </span>
            {type}
          </li>
        ))}
      </ul>
    </Section>
  );
}

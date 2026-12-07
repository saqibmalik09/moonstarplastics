import { reviews } from "@/config/business";
import { QuoteIcon, StarIcon } from "@/components/icons";
import { Tx } from "@/components/Tx";
import { Section, SectionHeading } from "@/components/ui";

export function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <Section id="reviews" labelledBy="reviews-heading">
      <SectionHeading
        id="reviews-heading"
        eyebrow={<Tx en="Customer feedback" ur="گاہکوں کی رائے" />}
        title={
          <Tx
            en="What buyers say about our shopper bags"
            ur="خریدار ہمارے شاپر بیگز کے بارے میں کیا کہتے ہیں"
          />
        }
        intro={
          <Tx
            en="Feedback from shopkeepers, wholesalers and shops we supply. Ask us for a reference in your own city before you place a large order."
            ur="دکانداروں اور ہول سیلرز کی رائے۔ بڑے آرڈر سے پہلے اپنے شہر کا ریفرنس مانگ لیں۔"
          />
        }
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((review) => (
          <li key={`${review.name}-${review.city}`}>
            <figure className="flex h-full flex-col rounded-card border border-line bg-white p-5 shadow-card">
              <QuoteIcon className="h-7 w-7 text-brand-200" />
              <blockquote className="mt-3 grow text-[0.9375rem] leading-relaxed text-body">
                {review.text}
              </blockquote>
              <figcaption className="mt-4 border-t border-line pt-4">
                <span className="mb-1.5 flex gap-0.5" aria-label="5 out of 5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} className="h-3.5 w-3.5 text-accent-500" />
                  ))}
                </span>
                <span className="block text-[0.9rem] font-bold text-ink">{review.name}</span>
                <span className="block text-[0.82rem] text-muted">
                  {review.role} · {review.city}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

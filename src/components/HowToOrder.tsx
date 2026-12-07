import { business, waLink } from "@/config/business";
import { ChatIcon, GlobeIcon, MailIcon, ShieldIcon, TruckIcon, WhatsAppIcon } from "@/components/icons";
import { Section, SectionHeading, buttonStyles } from "@/components/ui";

const STEPS = [
  {
    icon: ChatIcon,
    title: "Message us on WhatsApp",
    body: "Send the size, the colour and the quantity you need. A photo or a sample bag helps us match it exactly.",
  },
  {
    icon: ShieldIcon,
    title: "We confirm the quote and production time",
    body: "You get the rate per kilogram and what we can produce, in writing, before anything starts.",
  },
  {
    icon: TruckIcon,
    title: "Bulk delivery across Pakistan",
    body: "Your lot is produced, packed by weight and dispatched to your city. Repeat orders get a standing schedule.",
  },
];

export function HowToOrder() {
  return (
    <Section id="order" tone="surface" labelledBy="order-heading">
      <SectionHeading
        id="order-heading"
        eyebrow="How to order"
        title="Three steps from enquiry to delivered bulk order"
        intro="There is no form to fill and no sales agent in between. You talk to the factory directly."
      />

      <ol className="grid gap-5 sm:grid-cols-3">
        {STEPS.map(({ icon: Icon, title, body }, i) => (
          <li
            key={title}
            className="relative flex flex-col rounded-card border border-line bg-white p-5 shadow-card sm:p-6"
          >
            <span className="absolute -top-3 left-5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-700 font-display text-sm font-bold text-white">
              {i + 1}
            </span>
            <Icon className="mt-3 mb-3 h-8 w-8 text-brand-600" />
            <h3 className="text-[1.0625rem] font-bold">{title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{body}</p>
          </li>
        ))}
      </ol>

      {business.exportEnquiries ? (
        <div className="mt-8 grid items-center gap-6 rounded-xl2 border border-brand-100 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="flex items-center gap-2.5 text-[1.15rem] font-bold">
              <GlobeIcon className="h-6 w-6 text-accent-600" />
              Buying from outside Pakistan?
            </h3>
            <p className="mt-2 max-w-2xl text-[0.975rem] leading-relaxed text-body">
              Export enquiries are welcome. Share your destination country, the bag specification, the
              colours and your expected quantity. We discuss samples and agree the specification in
              writing before any bulk production begins — so you can verify us on a small order first.
            </p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <a
              href={waLink(
                `Hello ${business.brand}, I am an international buyer interested in polythene shopper bags. My country and requirement: `
              )}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonStyles.whatsapp} whitespace-nowrap`}
            >
              <WhatsAppIcon className="h-5 w-5" />
              Export enquiry
            </a>
            <a
              href={`mailto:${business.email}?subject=${encodeURIComponent("Export enquiry — polythene shopper bags")}`}
              className={`${buttonStyles.outline} whitespace-nowrap`}
            >
              <MailIcon className="h-5 w-5" />
              Email us
            </a>
          </div>
        </div>
      ) : null}
    </Section>
  );
}

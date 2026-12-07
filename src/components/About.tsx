import { business, formatAddress, locations, trustPoints } from "@/config/business";
import { trustIcons } from "@/components/icons";
import { Tx } from "@/components/Tx";
import { Card, IconBubble, Section, SectionHeading } from "@/components/ui";

export function About() {
  return (
    <Section id="about" tone="surface" labelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        eyebrow={<Tx en="About the factory" ur="فیکٹری کے بارے میں" />}
        title={
          <Tx
            en="Pakistan's polythene shopper bag manufacturer, direct from our factories in Rahim Yar Khan and Karachi"
            ur="پاکستان کا پولی تھین شاپر بیگ مینوفیکچرر — رحیم یار خان اور کراچی کی فیکٹریاں"
          />
        }
      />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="space-y-4 text-[1.0625rem] leading-relaxed text-body">
          <p>
            <strong className="font-semibold text-ink">{business.brand}</strong> is a polythene bag
            manufacturer with two factories: {formatAddress(locations[0])} and{" "}
            {formatAddress(locations[1])}. We make polythene shopper bags (plastic shopping bags) in
            line with the applicable government rules, and for the last {business.yearsSelling} years
            we have been supplying shopkeepers, wholesalers and businesses in our local market.
          </p>
          <p>
            Now we are ready to serve customers all over Pakistan. Because we are the manufacturer, you
            buy directly from the factory: no middlemen, consistent quality, and bags made to your
            exact requirement.
          </p>
          <p>
            We specialise in bulk orders. Our shoppers are sold by weight and come in three grades —
            Moonstar Plain, Colour and Moonstar White — in standard sizes from ¼ kg (7 × 9 inches) up
            to 10 kg (21 × 26 inches), plus any custom size on request. Custom colours and bags for
            carrying hot or cold liquids are part of our regular production, not a special order.
          </p>
          <p>
            We also run our own printing line, so your shop name, logo, phone number or address can be
            printed straight onto the bag — in one colour or several. Every bag your customer carries
            out of the shop becomes your advertisement.
          </p>
          <p className="rounded-card border-l-4 border-accent-400 bg-white px-5 py-4 text-[1rem] font-medium text-ink-soft shadow-card">
            Tell us the size, the colour, the printing and the quantity you need on WhatsApp{" "}
            {business.phoneDisplay}. We confirm what we can produce before you commit to anything —
            that is how both local shopkeepers and international buyers can check us without risk.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {trustPoints.map((point) => {
            const Icon = trustIcons[point.icon];
            return (
              <li key={point.title}>
                <Card className="p-4 sm:p-5">
                  <IconBubble>
                    <Icon className="h-6 w-6" />
                  </IconBubble>
                  <h3 className="text-[1.0125rem] font-bold">{point.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-body">{point.body}</p>
                </Card>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}

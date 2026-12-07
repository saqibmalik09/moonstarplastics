import { products } from "@/config/business";
import { CheckIcon, productIcons, WhatsAppIcon } from "@/components/icons";
import { Tx, WaPair } from "@/components/Tx";
import { Card, IconBubble, Section, SectionHeading, buttonStyles } from "@/components/ui";

export function Products() {
  return (
    <Section id="products" labelledBy="products-heading">
      <SectionHeading
        id="products-heading"
        eyebrow={<Tx en="What we manufacture" ur="ہم کیا بناتے ہیں" />}
        title={
          <Tx
            en="Shopper bags, printed bags, custom sizes and liquid-grade bags"
            ur="شاپر بیگز، پرنٹڈ بیگز، کسٹم سائز اور مائع والے بیگز"
          />
        }
        intro={
          <Tx
            en="Every item below is produced at our own factory, including the printing. Pick the closest match and send us your size, colour and quantity — we will confirm the rate on WhatsApp."
            ur="نیچے ہر چیز ہماری فیکٹری میں بنتی ہے، پرنٹنگ سمیت۔ سائز، رنگ اور مقدار واٹس ایپ پر بھیجیں — ریٹ وہیں بتائیں گے۔"
          />
        }
      />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          const Icon = productIcons[product.slug as keyof typeof productIcons];
          return (
            <li key={product.slug}>
              <Card>
                <div className="mb-1 flex items-start justify-between gap-3">
                  <IconBubble tone={product.slug === "printed" ? "accent" : "brand"}>
                    {Icon ? <Icon className="h-6 w-6" /> : null}
                  </IconBubble>
                  {product.flag ? (
                    <span className="rounded-full bg-accent-50 px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-accent-700 uppercase">
                      {product.flag}
                    </span>
                  ) : null}
                </div>

                <h3 className="text-[1.1rem] font-bold">{product.name}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{product.summary}</p>

                <ul className="mt-4 space-y-2">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-[0.9rem] leading-relaxed text-body">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-wa-ink" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>

                <WaPair
                  enMsg={product.waMessage}
                  urMsg={`السلام علیکم مون اسٹار پلاسٹکس، ${product.name} کا ریٹ چاہیے۔ سائز / مقدار:`}
                  ariaEn={`Ask the price of ${product.name} on WhatsApp`}
                  ariaUr={`${product.name} واٹس ایپ`}
                  className={`${buttonStyles.outline} mt-5 w-full`}
                  urLabel={
                    <>
                      <WhatsAppIcon className="h-5 w-5 text-wa-ink" />
                      واٹس ایپ پر ریٹ
                    </>
                  }
                  enLabel={
                    <>
                      <WhatsAppIcon className="h-5 w-5 text-wa-ink" />
                      Ask price on WhatsApp
                    </>
                  }
                />
              </Card>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

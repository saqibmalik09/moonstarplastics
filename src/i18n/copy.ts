/** Urdu is the default. English is opt-in from the header dropdown. */

export const DEFAULT_LANG = "ur" as const;
export type Lang = "ur" | "en";
export const LANG_KEY = "moonstar-lang";

export const waDefault = {
  ur: "السلام علیکم مون اسٹار پلاسٹکس، مجھے پولی تھین شاپر بیگز کا تھوک ریٹ چاہیے۔ سائز / مقدار:",
  en: "Assalam o Alaikum, I want a bulk quote for polythene shopper bags from Moonstar Plastics.",
} as const;

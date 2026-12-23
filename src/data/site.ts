// Client facts used on the page. Sources: veon/client.json, design/concept.md.
import raw from "./houses.json";

export type AreaGroup = "s" | "m" | "l";
export type PlotGroup = "std" | "big";
export interface House {
  name: string; slug: string; area: number; beds: number; plot: string;
  areaGroup: AreaGroup; plotGroup: PlotGroup;
}

/** Ukrainian plural forms: 1 проєкт, 2–4 проєкти, 5+ проєктів. */
export function plural(n: number, one: string, few: string, many: string): string {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
}
export const projects = (n: number) => `${n}\u00a0${plural(n, "проєкт", "проєкти", "проєктів")}`;
export const bedrooms = (n: number) => `${n}\u00a0${plural(n, "спальня", "спальні", "спалень")}`;

export const houses: House[] = raw
  .map((h): House => ({
    ...h,
    plot: h.plot.replace("-", "–"),
    areaGroup: h.area < 200 ? "s" : h.area <= 240 ? "m" : "l",
    plotGroup: h.plot.includes("-") ? "big" : "std",
  }))
  .sort((a, b) => a.area - b.area);

export const areaGroups: { id: AreaGroup; label: string; hero: string }[] = [
  { id: "s", label: "До 200 м²", hero: "до 200 м²" },
  { id: "m", label: "200–240 м²", hero: "200–240 м²" },
  { id: "l", label: "Понад 240 м²", hero: "понад 240 м²" },
];

const wa = (text: string) => `https://wa.me/380687020707?text=${encodeURIComponent(text)}`;
export const contacts = {
  phone: { href: "tel:+380687020707", text: "+38 068 702 07 07" },
  phone2: { href: "tel:+380667020707", text: "+38 066 702 07 07" },
  coopPhone: { href: "tel:+380981720707", text: "+38 098 172 07 07" },
  coopMail: { href: "mailto:ozon.cooperation@gmail.com", text: "ozon.cooperation@gmail.com" },
  mail: { href: "mailto:office@ozon-ltd.com", text: "office@ozon-ltd.com" },
  telegram: "https://t.me/ozon_villag",
  messenger: "https://m.me/ozon.development",
  hours: "Пн–Пт 10:00–18:00. Субота й неділя за попереднім записом.",
};
export const ask = {
  house: (h: House) => wa(`Добрий день! Цікавить будинок ${h.name}, ${h.area} м². Підкажіть, будь ласка, вартість і коли можна оглянути`),
  general: wa("Добрий день! Хочу запитати про будинок в OZON Village."),
  plots: wa("Добрий день! Підкажіть, будь ласка, які ділянки в OZON Village вільні зараз."),
  price: wa("Добрий день! Підкажіть, будь ласка, вартість будинку в OZON Village та умови розтермінування на 12 місяців."),
  visit: wa("Добрий день! Хочу домовитися про перегляд містечка OZON Village."),
  progress: wa("Добрий день! Підкажіть, будь ласка, як зараз просувається будівництво OZON Village."),
};
export const mapRoute = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Черніїв, вулиця Озонова, OZON Village")}`;

export const nav = [
  { href: "#budynky", text: "Будинки" },
  { href: "#umovy", text: "Умови" },
  { href: "#mistechko", text: "Містечко" },
  { href: "#doroha", text: "Дорога" },
  { href: "#khid", text: "Хід будівництва" },
  { href: "#kontakty", text: "Контакти" },
];
export const socials = [
  { href: "https://www.instagram.com/ozon.development/", text: "Instagram" },
  { href: "https://www.facebook.com/ozon.development/", text: "Facebook" },
  { href: "https://www.youtube.com/channel/UCTgeOeOGLqkj1iGgLxT0-qA", text: "YouTube" },
];
export const SOON = "Розділ у розробці";
export const PHOTO_DATE = "Фото зі звіту, листопад / грудень 2025";

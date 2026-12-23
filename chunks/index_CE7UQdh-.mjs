import { c as createComponent, r as renderTemplate, a as renderSlot, b as renderHead, d as addAttribute, e as createAstro, m as maybeRenderHead, f as renderComponent, g as renderScript, A as AstroError, E as ExpectedImage, L as LocalImageUsedWrongly, M as MissingImageDimension, U as UnsupportedImageFormat, I as IncompatibleDescriptorOptions, h as UnsupportedImageConversion, t as toStyleString, N as NoImageMetadata, F as FailedToFetchRemoteImageDimensions, i as ExpectedImageOptions, j as ExpectedNotESMImage, k as InvalidImageService, l as ImageMissingAlt, s as spreadAttributes, n as ExperimentalFontsNotEnabled, o as FontFamilyNotFound, u as unescapeHTML, p as Fragment } from './astro/server_DJ4uARTZ.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */
import { joinPaths, isRemotePath } from '@astrojs/internal-helpers/path';
import { isRemoteAllowed } from '@astrojs/internal-helpers/remote';
import * as mime from 'mrmime';
import '../renderers.mjs';

const displayFont = "/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/geologica-cyrillic-wght-normal.DbeVG3Ps.woff2";

const bodyFont = "/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/golos-text-cyrillic-wght-normal.mKek_fSS.woff2";

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$7 = createAstro();
const $$Base = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Base;
  const { lang, title, description, canonical } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(["<html", '> <head><meta charset="utf-8"><script>document.documentElement.classList.add("js")<\/script><meta name="viewport" content="width=device-width, initial-scale=1"><title>', '</title><meta name="description"', ">", '<meta property="og:type" content="website"><meta property="og:locale" content="uk_UA"><meta property="og:title"', '><meta property="og:description"', '><meta name="robots" content="noindex"><link rel="icon" type="image/png" href="./favicon.png"><link rel="preload"', ' as="font" type="font/woff2" crossorigin><link rel="preload"', ' as="font" type="font/woff2" crossorigin>', "", '</head> <body id="top"> <a class="skip-link" href="#main">\u0414\u043E \u0437\u043C\u0456\u0441\u0442\u0443</a> ', ' <main id="main" tabindex="-1">', "</main> ", " </body></html>"])), addAttribute(lang, "lang"), title, addAttribute(description, "content"), canonical && renderTemplate`<link rel="canonical"${addAttribute(canonical, "href")}>`, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(displayFont, "href"), addAttribute(bodyFont, "href"), renderSlot($$result, $$slots["head"]), renderHead(), renderSlot($$result, $$slots["header"]), renderSlot($$result, $$slots["default"]), renderSlot($$result, $$slots["footer"]));
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/layouts/Base.astro", void 0);

const $$Astro$6 = createAstro();
const $$Icon = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$Icon;
  const { name, size = 20, class: cls } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<svg${addAttribute(cls, "class")}${addAttribute(size, "width")}${addAttribute(size, "height")} viewBox="0 0 24 24" fill="none" stroke="currentColor"${addAttribute(name === "check" ? 3 : 1.8, "stroke-width")} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"> ${name === "phone" && renderTemplate`<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6 19.800 19.800 0 0 1-3.100-8.700A2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.3 1.800.6 2.800.7a2 2 0 0 1 1.700 2z"></path>`} ${name === "check" && renderTemplate`<path d="m4 12.500 5 5 11-11"></path>`} </svg>`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Icon.astro", void 0);

const logo = "/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/logo.Dzi7_oz4.svg";

const raw = [
	{
		name: "VILLA ROSA",
		area: 162,
		plot: "7,1",
		beds: 2,
		slug: "villa-rosa"
	},
	{
		name: "VILLA SPOKIY",
		area: 196,
		plot: "7,1",
		beds: 3,
		slug: "villa-spokiy"
	},
	{
		name: "VILLA KLEN",
		area: 229,
		plot: "8,5",
		beds: 5,
		slug: "villa-klen"
	},
	{
		name: "VILLA SKELYA",
		area: 235,
		plot: "8,5",
		beds: 3,
		slug: "villa-skelya"
	},
	{
		name: "VILLA TYSHA",
		area: 231,
		plot: "7,9",
		beds: 3,
		slug: "villa-tysha"
	},
	{
		name: "VILLA STEP",
		area: 168,
		plot: "7,45",
		beds: 3,
		slug: "villa-step"
	},
	{
		name: "VILLA GRANDE",
		area: 304,
		plot: "10",
		beds: 3,
		slug: "villa-grande"
	},
	{
		name: "VILLA COMFORT",
		area: 167,
		plot: "8",
		beds: 3,
		slug: "villa-comfort"
	},
	{
		name: "VILLA ZLAHODA",
		area: 220,
		plot: "7",
		beds: 3,
		slug: "villa-zlahoda"
	},
	{
		name: "VILLA ZAHID",
		area: 223,
		plot: "8",
		beds: 3,
		slug: "villa-zahid"
	},
	{
		name: "VILLA VESNA В",
		area: 149,
		plot: "5,5",
		beds: 3,
		slug: "villa-vesna-b"
	},
	{
		name: "VILLA OBERIH",
		area: 192,
		plot: "10-25",
		beds: 3,
		slug: "villa-oberih"
	},
	{
		name: "VILLA MRIYA",
		area: 406,
		plot: "10-25",
		beds: 3,
		slug: "villa-mriya"
	},
	{
		name: "VILLA PROSTIR",
		area: 226,
		plot: "10-25",
		beds: 2,
		slug: "villa-prostir"
	},
	{
		name: "VILLA HARMONIA",
		area: 170,
		plot: "10-25",
		beds: 3,
		slug: "villa-harmonia"
	},
	{
		name: "VILLA NEBOKRAY",
		area: 288,
		plot: "10-25",
		beds: 3,
		slug: "villa-nebokray"
	},
	{
		name: "VILLA SVITANOK",
		area: 234,
		plot: "10-25",
		beds: 3,
		slug: "villa-svitanok"
	}
];

function plural(n, one, few, many) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return one;
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return few;
  return many;
}
const projects = (n) => `${n} ${plural(n, "проєкт", "проєкти", "проєктів")}`;
const bedrooms = (n) => `${n} ${plural(n, "спальня", "спальні", "спалень")}`;
const houses = raw.map((h) => ({
  ...h,
  plot: h.plot.replace("-", "–"),
  areaGroup: h.area < 200 ? "s" : h.area <= 240 ? "m" : "l",
  plotGroup: h.plot.includes("-") ? "big" : "std"
})).sort((a, b) => a.area - b.area);
const areaGroups = [
  { id: "s", label: "До 200 м²", hero: "до 200 м²" },
  { id: "m", label: "200–240 м²", hero: "200–240 м²" },
  { id: "l", label: "Понад 240 м²", hero: "понад 240 м²" }
];
const wa = (text) => `https://wa.me/380687020707?text=${encodeURIComponent(text)}`;
const contacts = {
  phone: { href: "tel:+380687020707", text: "+38 068 702 07 07" },
  phone2: { href: "tel:+380667020707", text: "+38 066 702 07 07" },
  coopPhone: { href: "tel:+380981720707", text: "+38 098 172 07 07" },
  coopMail: { href: "mailto:ozon.cooperation@gmail.com", text: "ozon.cooperation@gmail.com" },
  mail: { href: "mailto:office@ozon-ltd.com", text: "office@ozon-ltd.com" },
  telegram: "https://t.me/ozon_villag",
  messenger: "https://m.me/ozon.development",
  hours: "Пн–Пт 10:00–18:00. Субота й неділя за попереднім записом."
};
const ask = {
  house: (h) => wa(`Добрий день! Цікавить будинок ${h.name}, ${h.area} м². Підкажіть, будь ласка, вартість і коли можна оглянути`),
  general: wa("Добрий день! Хочу запитати про будинок в OZON Village."),
  plots: wa("Добрий день! Підкажіть, будь ласка, які ділянки в OZON Village вільні зараз."),
  price: wa("Добрий день! Підкажіть, будь ласка, вартість будинку в OZON Village та умови розтермінування на 12 місяців."),
  visit: wa("Добрий день! Хочу домовитися про перегляд містечка OZON Village."),
  progress: wa("Добрий день! Підкажіть, будь ласка, як зараз просувається будівництво OZON Village.")
};
const mapRoute = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Черніїв, вулиця Озонова, OZON Village")}`;
const nav = [
  { href: "#budynky", text: "Будинки" },
  { href: "#umovy", text: "Умови" },
  { href: "#mistechko", text: "Містечко" },
  { href: "#doroha", text: "Дорога" },
  { href: "#khid", text: "Хід будівництва" },
  { href: "#kontakty", text: "Контакти" }
];
const socials = [
  { href: "https://www.instagram.com/ozon.development/", text: "Instagram" },
  { href: "https://www.facebook.com/ozon.development/", text: "Facebook" },
  { href: "https://www.youtube.com/channel/UCTgeOeOGLqkj1iGgLxT0-qA", text: "YouTube" }
];
const SOON = "Розділ у розробці";
const PHOTO_DATE = "Фото зі звіту, листопад / грудень 2025";

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="header" data-header data-astro-cid-3ef6ksr2> <a class="plate" href="#top" aria-label="OZON Village, на початок сторінки" data-astro-cid-3ef6ksr2><img${addAttribute(logo, "src")} width="60" height="60" alt="" data-astro-cid-3ef6ksr2></a> <div class="row" data-astro-cid-3ef6ksr2> <nav class="nav" aria-label="Головне меню" data-astro-cid-3ef6ksr2> <ul data-astro-cid-3ef6ksr2>${nav.map((n) => renderTemplate`<li data-astro-cid-3ef6ksr2><a${addAttribute(n.href, "href")} data-astro-cid-3ef6ksr2>${n.text}</a></li>`)}</ul> </nav> <a class="phone"${addAttribute(contacts.phone.href, "href")} data-astro-cid-3ef6ksr2>${contacts.phone.text}</a> <a class="btn action" href="#budynky" data-astro-cid-3ef6ksr2>Підібрати будинок</a> </div> <div class="tools" data-astro-cid-3ef6ksr2> <a class="call"${addAttribute(contacts.phone.href, "href")}${addAttribute(`\u041F\u043E\u0434\u0437\u0432\u043E\u043D\u0438\u0442\u0438 ${contacts.phone.text}`, "aria-label")} data-astro-cid-3ef6ksr2>${renderComponent($$result, "Icon", $$Icon, { "name": "phone", "size": 24, "data-astro-cid-3ef6ksr2": true })}</a> <button class="menu-btn" type="button" aria-haspopup="dialog" aria-controls="menu" data-menu-open data-astro-cid-3ef6ksr2>Меню</button> </div> </header> <dialog class="menu" id="menu" aria-label="Меню" data-astro-cid-3ef6ksr2> <div class="menu__top" data-astro-cid-3ef6ksr2> <span class="plate plate--menu" data-astro-cid-3ef6ksr2><img${addAttribute(logo, "src")} width="60" height="60" alt="" data-astro-cid-3ef6ksr2></span> <button class="menu-btn" type="button" data-menu-close data-astro-cid-3ef6ksr2>Закрити</button> </div> <ul class="menu__nav" data-astro-cid-3ef6ksr2>${nav.map((n) => renderTemplate`<li data-astro-cid-3ef6ksr2><a${addAttribute(n.href, "href")} data-astro-cid-3ef6ksr2>${n.text}</a></li>`)}</ul> <div class="menu__contacts" data-astro-cid-3ef6ksr2> <a class="menu__phone"${addAttribute(contacts.phone.href, "href")} data-astro-cid-3ef6ksr2>${contacts.phone.text}</a> <ul class="menu__channels" data-astro-cid-3ef6ksr2> <li data-astro-cid-3ef6ksr2><a class="link"${addAttribute(ask.general, "href")} target="_blank" rel="noopener" data-astro-cid-3ef6ksr2>WhatsApp</a></li> <li data-astro-cid-3ef6ksr2><a class="link"${addAttribute(contacts.telegram, "href")} target="_blank" rel="noopener" data-astro-cid-3ef6ksr2>Telegram</a></li> <li data-astro-cid-3ef6ksr2><a class="link"${addAttribute(contacts.messenger, "href")} target="_blank" rel="noopener" data-astro-cid-3ef6ksr2>Messenger</a></li> </ul> <p data-astro-cid-3ef6ksr2>${contacts.hours}</p> </div> </dialog>  ${renderScript($$result, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Header.astro", void 0);

const $$Astro$5 = createAstro();
const $$Section = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Section;
  const { id, rec, class: cls, labelledby } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section${addAttribute(id, "id")}${addAttribute(rec, "data-rec")}${addAttribute(cls, "class")}${addAttribute(labelledby, "aria-labelledby")}> ${renderSlot($$result, $$slots["default"])} </section>`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Section.astro", void 0);

const VALID_SUPPORTED_FORMATS = [
  "jpeg",
  "jpg",
  "png",
  "tiff",
  "webp",
  "gif",
  "svg",
  "avif"
];
const DEFAULT_OUTPUT_FORMAT = "webp";
const DEFAULT_HASH_PROPS = [
  "src",
  "width",
  "height",
  "format",
  "quality",
  "fit",
  "position"
];

const DEFAULT_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  960,
  // older horizontal phones
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  1920,
  // 1080p
  2048,
  // QXGA
  2560,
  // WQXGA
  3200,
  // QHD+
  3840,
  // 4K
  4480,
  // 4.5K
  5120,
  // 5K
  6016
  // 6K
];
const LIMITED_RESOLUTIONS = [
  640,
  // older and lower-end phones
  750,
  // iPhone 6-8
  828,
  // iPhone XR/11
  1080,
  // iPhone 6-8 Plus
  1280,
  // 720p
  1668,
  // Various iPads
  2048,
  // QXGA
  2560
  // WQXGA
];
const getWidths = ({
  width,
  layout,
  breakpoints = DEFAULT_RESOLUTIONS,
  originalWidth
}) => {
  const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
  if (layout === "full-width") {
    return breakpoints.filter(smallerThanOriginal);
  }
  if (!width) {
    return [];
  }
  const doubleWidth = width * 2;
  const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
  if (layout === "fixed") {
    return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
  }
  if (layout === "constrained") {
    return [
      // Always include the image at 1x and 2x the specified width
      width,
      doubleWidth,
      ...breakpoints
    ].filter((w) => w <= maxSize).sort((a, b) => a - b);
  }
  return [];
};
const getSizesAttribute = ({
  width,
  layout
}) => {
  if (!width || !layout) {
    return void 0;
  }
  switch (layout) {
    // If screen is wider than the max size then image width is the max size,
    // otherwise it's the width of the screen
    case "constrained":
      return `(min-width: ${width}px) ${width}px, 100vw`;
    // Image is always the same width, whatever the size of the screen
    case "fixed":
      return `${width}px`;
    // Image is always the width of the screen
    case "full-width":
      return `100vw`;
    case "none":
    default:
      return void 0;
  }
};

function isESMImportedImage(src) {
  return typeof src === "object" || typeof src === "function" && "src" in src;
}
function isRemoteImage(src) {
  return typeof src === "string";
}
async function resolveSrc(src) {
  if (typeof src === "object" && "then" in src) {
    const resource = await src;
    return resource.default ?? resource;
  }
  return src;
}

function isLocalService(service) {
  if (!service) {
    return false;
  }
  return "transform" in service;
}
function parseQuality(quality) {
  let result = parseInt(quality);
  if (Number.isNaN(result)) {
    return quality;
  }
  return result;
}
const sortNumeric = (a, b) => a - b;
const baseService = {
  validateOptions(options) {
    if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) {
      throw new AstroError({
        ...ExpectedImage,
        message: ExpectedImage.message(
          JSON.stringify(options.src),
          typeof options.src,
          JSON.stringify(options, (_, v) => v === void 0 ? null : v)
        )
      });
    }
    if (!isESMImportedImage(options.src)) {
      if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) {
        throw new AstroError({
          ...LocalImageUsedWrongly,
          message: LocalImageUsedWrongly.message(options.src)
        });
      }
      let missingDimension;
      if (!options.width && !options.height) {
        missingDimension = "both";
      } else if (!options.width && options.height) {
        missingDimension = "width";
      } else if (options.width && !options.height) {
        missingDimension = "height";
      }
      if (missingDimension) {
        throw new AstroError({
          ...MissingImageDimension,
          message: MissingImageDimension.message(missingDimension, options.src)
        });
      }
    } else {
      if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) {
        throw new AstroError({
          ...UnsupportedImageFormat,
          message: UnsupportedImageFormat.message(
            options.src.format,
            options.src.src,
            VALID_SUPPORTED_FORMATS
          )
        });
      }
      if (options.widths && options.densities) {
        throw new AstroError(IncompatibleDescriptorOptions);
      }
      if (options.src.format === "svg") {
        options.format = "svg";
      }
      if (options.src.format === "svg" && options.format !== "svg" || options.src.format !== "svg" && options.format === "svg") {
        throw new AstroError(UnsupportedImageConversion);
      }
    }
    if (!options.format) {
      options.format = DEFAULT_OUTPUT_FORMAT;
    }
    if (options.width) options.width = Math.round(options.width);
    if (options.height) options.height = Math.round(options.height);
    if (options.layout && options.width && options.height) {
      options.fit ??= "cover";
      delete options.layout;
    }
    if (options.fit === "none") {
      delete options.fit;
    }
    return options;
  },
  getHTMLAttributes(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const {
      src,
      width,
      height,
      format,
      quality,
      densities,
      widths,
      formats,
      layout,
      priority,
      fit,
      position,
      ...attributes
    } = options;
    return {
      ...attributes,
      width: targetWidth,
      height: targetHeight,
      loading: attributes.loading ?? "lazy",
      decoding: attributes.decoding ?? "async"
    };
  },
  getSrcSet(options) {
    const { targetWidth, targetHeight } = getTargetDimensions(options);
    const aspectRatio = targetWidth / targetHeight;
    const { widths, densities } = options;
    const targetFormat = options.format ?? DEFAULT_OUTPUT_FORMAT;
    let transformedWidths = (widths ?? []).sort(sortNumeric);
    let imageWidth = options.width;
    let maxWidth = Infinity;
    if (isESMImportedImage(options.src)) {
      imageWidth = options.src.width;
      maxWidth = imageWidth;
      if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
        transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
        transformedWidths.push(maxWidth);
      }
    }
    transformedWidths = Array.from(new Set(transformedWidths));
    const {
      width: transformWidth,
      height: transformHeight,
      ...transformWithoutDimensions
    } = options;
    let allWidths = [];
    if (densities) {
      const densityValues = densities.map((density) => {
        if (typeof density === "number") {
          return density;
        } else {
          return parseFloat(density);
        }
      });
      const densityWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density));
      allWidths = densityWidths.map((width, index) => ({
        width,
        descriptor: `${densityValues[index]}x`
      }));
    } else if (transformedWidths.length > 0) {
      allWidths = transformedWidths.map((width) => ({
        width,
        descriptor: `${width}w`
      }));
    }
    return allWidths.map(({ width, descriptor }) => {
      const height = Math.round(width / aspectRatio);
      const transform = { ...transformWithoutDimensions, width, height };
      return {
        transform,
        descriptor,
        attributes: {
          type: `image/${targetFormat}`
        }
      };
    });
  },
  getURL(options, imageConfig) {
    const searchParams = new URLSearchParams();
    if (isESMImportedImage(options.src)) {
      searchParams.append("href", options.src.src);
    } else if (isRemoteAllowed(options.src, imageConfig)) {
      searchParams.append("href", options.src);
    } else {
      return options.src;
    }
    const params = {
      w: "width",
      h: "height",
      q: "quality",
      f: "format",
      fit: "fit",
      position: "position"
    };
    Object.entries(params).forEach(([param, key]) => {
      options[key] && searchParams.append(param, options[key].toString());
    });
    const imageEndpoint = joinPaths("/C:/Program Files/Git/veon-demo-ozon-ltd/", imageConfig.endpoint.route);
    return `${imageEndpoint}?${searchParams}`;
  },
  parseURL(url) {
    const params = url.searchParams;
    if (!params.has("href")) {
      return void 0;
    }
    const transform = {
      src: params.get("href"),
      width: params.has("w") ? parseInt(params.get("w")) : void 0,
      height: params.has("h") ? parseInt(params.get("h")) : void 0,
      format: params.get("f"),
      quality: params.get("q"),
      fit: params.get("fit"),
      position: params.get("position") ?? void 0
    };
    return transform;
  }
};
function getTargetDimensions(options) {
  let targetWidth = options.width;
  let targetHeight = options.height;
  if (isESMImportedImage(options.src)) {
    const aspectRatio = options.src.width / options.src.height;
    if (targetHeight && !targetWidth) {
      targetWidth = Math.round(targetHeight * aspectRatio);
    } else if (targetWidth && !targetHeight) {
      targetHeight = Math.round(targetWidth / aspectRatio);
    } else if (!targetWidth && !targetHeight) {
      targetWidth = options.src.width;
      targetHeight = options.src.height;
    }
  }
  return {
    targetWidth,
    targetHeight
  };
}

function isImageMetadata(src) {
  return src.fsPath && !("fsPath" in src);
}

const cssFitValues = ["fill", "contain", "cover", "scale-down"];
function addCSSVarsToStyle(vars, styles) {
  const cssVars = Object.entries(vars).filter(([_, value]) => value !== void 0 && value !== false).map(([key, value]) => `--${key}: ${value};`).join(" ");
  if (!styles) {
    return cssVars;
  }
  const style = typeof styles === "string" ? styles : toStyleString(styles);
  return `${cssVars} ${style}`;
}

const decoder = new TextDecoder();
const toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
const toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + ("0" + i.toString(16)).slice(-2), "");
const readInt16LE = (input, offset = 0) => {
  const val = input[offset] + input[offset + 1] * 2 ** 8;
  return val | (val & 2 ** 15) * 131070;
};
const readUInt16BE = (input, offset = 0) => input[offset] * 2 ** 8 + input[offset + 1];
const readUInt16LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8;
const readUInt24LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16;
const readInt32LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16 + (input[offset + 3] << 24);
const readUInt32BE = (input, offset = 0) => input[offset] * 2 ** 24 + input[offset + 1] * 2 ** 16 + input[offset + 2] * 2 ** 8 + input[offset + 3];
const readUInt32LE = (input, offset = 0) => input[offset] + input[offset + 1] * 2 ** 8 + input[offset + 2] * 2 ** 16 + input[offset + 3] * 2 ** 24;
const methods = {
  readUInt16BE,
  readUInt16LE,
  readUInt32BE,
  readUInt32LE
};
function readUInt(input, bits, offset, isBigEndian) {
  offset = offset || 0;
  const endian = isBigEndian ? "BE" : "LE";
  const methodName = "readUInt" + bits + endian;
  return methods[methodName](input, offset);
}
function readBox(buffer, offset) {
  if (buffer.length - offset < 4) return;
  const boxSize = readUInt32BE(buffer, offset);
  if (buffer.length - offset < boxSize) return;
  return {
    name: toUTF8String(buffer, 4 + offset, 8 + offset),
    offset,
    size: boxSize
  };
}
function findBox(buffer, boxName, offset) {
  while (offset < buffer.length) {
    const box = readBox(buffer, offset);
    if (!box) break;
    if (box.name === boxName) return box;
    offset += box.size;
  }
}

const BMP = {
  validate: (input) => toUTF8String(input, 0, 2) === "BM",
  calculate: (input) => ({
    height: Math.abs(readInt32LE(input, 22)),
    width: readUInt32LE(input, 18)
  })
};

const TYPE_ICON = 1;
const SIZE_HEADER$1 = 2 + 2 + 2;
const SIZE_IMAGE_ENTRY = 1 + 1 + 1 + 1 + 2 + 2 + 4 + 4;
function getSizeFromOffset(input, offset) {
  const value = input[offset];
  return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
  const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
  return {
    height: getSizeFromOffset(input, offset + 1),
    width: getSizeFromOffset(input, offset)
  };
}
const ICO = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_ICON;
  },
  calculate(input) {
    const nbImages = readUInt16LE(input, 4);
    const imageSize = getImageSize$1(input, 0);
    if (nbImages === 1) return imageSize;
    const imgs = [imageSize];
    for (let imageIndex = 1; imageIndex < nbImages; imageIndex += 1) {
      imgs.push(getImageSize$1(input, imageIndex));
    }
    return {
      height: imageSize.height,
      images: imgs,
      width: imageSize.width
    };
  }
};

const TYPE_CURSOR = 2;
const CUR = {
  validate(input) {
    const reserved = readUInt16LE(input, 0);
    const imageCount = readUInt16LE(input, 4);
    if (reserved !== 0 || imageCount === 0) return false;
    const imageType = readUInt16LE(input, 2);
    return imageType === TYPE_CURSOR;
  },
  calculate: (input) => ICO.calculate(input)
};

const DDS = {
  validate: (input) => readUInt32LE(input, 0) === 542327876,
  calculate: (input) => ({
    height: readUInt32LE(input, 12),
    width: readUInt32LE(input, 16)
  })
};

const gifRegexp = /^GIF8[79]a/;
const GIF = {
  validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
  calculate: (input) => ({
    height: readUInt16LE(input, 8),
    width: readUInt16LE(input, 6)
  })
};

const brandMap = {
  avif: "avif",
  avis: "avif",
  // avif-sequence
  mif1: "heif",
  msf1: "heif",
  // heif-sequence
  heic: "heic",
  heix: "heic",
  hevc: "heic",
  // heic-sequence
  hevx: "heic"
  // heic-sequence
};
function detectBrands(buffer, start, end) {
  let brandsDetected = {};
  for (let i = start; i <= end; i += 4) {
    const brand = toUTF8String(buffer, i, i + 4);
    if (brand in brandMap) {
      brandsDetected[brand] = 1;
    }
  }
  if ("avif" in brandsDetected || "avis" in brandsDetected) {
    return "avif";
  } else if ("heic" in brandsDetected || "heix" in brandsDetected || "hevc" in brandsDetected || "hevx" in brandsDetected) {
    return "heic";
  } else if ("mif1" in brandsDetected || "msf1" in brandsDetected) {
    return "heif";
  }
}
const HEIF = {
  validate(buffer) {
    const ftype = toUTF8String(buffer, 4, 8);
    const brand = toUTF8String(buffer, 8, 12);
    return "ftyp" === ftype && brand in brandMap;
  },
  calculate(buffer) {
    const metaBox = findBox(buffer, "meta", 0);
    const iprpBox = metaBox && findBox(buffer, "iprp", metaBox.offset + 12);
    const ipcoBox = iprpBox && findBox(buffer, "ipco", iprpBox.offset + 8);
    const ispeBox = ipcoBox && findBox(buffer, "ispe", ipcoBox.offset + 8);
    if (ispeBox) {
      return {
        height: readUInt32BE(buffer, ispeBox.offset + 16),
        width: readUInt32BE(buffer, ispeBox.offset + 12),
        type: detectBrands(buffer, 8, metaBox.offset)
      };
    }
    throw new TypeError("Invalid HEIF, no size found");
  }
};

const SIZE_HEADER = 4 + 4;
const FILE_LENGTH_OFFSET = 4;
const ENTRY_LENGTH_OFFSET = 4;
const ICON_TYPE_SIZE = {
  ICON: 32,
  "ICN#": 32,
  // m => 16 x 16
  "icm#": 16,
  icm4: 16,
  icm8: 16,
  // s => 16 x 16
  "ics#": 16,
  ics4: 16,
  ics8: 16,
  is32: 16,
  s8mk: 16,
  icp4: 16,
  // l => 32 x 32
  icl4: 32,
  icl8: 32,
  il32: 32,
  l8mk: 32,
  icp5: 32,
  ic11: 32,
  // h => 48 x 48
  ich4: 48,
  ich8: 48,
  ih32: 48,
  h8mk: 48,
  // . => 64 x 64
  icp6: 64,
  ic12: 32,
  // t => 128 x 128
  it32: 128,
  t8mk: 128,
  ic07: 128,
  // . => 256 x 256
  ic08: 256,
  ic13: 256,
  // . => 512 x 512
  ic09: 512,
  ic14: 512,
  // . => 1024 x 1024
  ic10: 1024
};
function readImageHeader(input, imageOffset) {
  const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
  return [
    toUTF8String(input, imageOffset, imageLengthOffset),
    readUInt32BE(input, imageLengthOffset)
  ];
}
function getImageSize(type) {
  const size = ICON_TYPE_SIZE[type];
  return { width: size, height: size, type };
}
const ICNS = {
  validate: (input) => toUTF8String(input, 0, 4) === "icns",
  calculate(input) {
    const inputLength = input.length;
    const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
    let imageOffset = SIZE_HEADER;
    let imageHeader = readImageHeader(input, imageOffset);
    let imageSize = getImageSize(imageHeader[0]);
    imageOffset += imageHeader[1];
    if (imageOffset === fileLength) return imageSize;
    const result = {
      height: imageSize.height,
      images: [imageSize],
      width: imageSize.width
    };
    while (imageOffset < fileLength && imageOffset < inputLength) {
      imageHeader = readImageHeader(input, imageOffset);
      imageSize = getImageSize(imageHeader[0]);
      imageOffset += imageHeader[1];
      result.images.push(imageSize);
    }
    return result;
  }
};

const J2C = {
  // TODO: this doesn't seem right. SIZ marker doesn't have to be right after the SOC
  validate: (input) => toHexString(input, 0, 4) === "ff4fff51",
  calculate: (input) => ({
    height: readUInt32BE(input, 12),
    width: readUInt32BE(input, 8)
  })
};

const JP2 = {
  validate(input) {
    if (readUInt32BE(input, 4) !== 1783636e3 || readUInt32BE(input, 0) < 1) return false;
    const ftypBox = findBox(input, "ftyp", 0);
    if (!ftypBox) return false;
    return readUInt32BE(input, ftypBox.offset + 4) === 1718909296;
  },
  calculate(input) {
    const jp2hBox = findBox(input, "jp2h", 0);
    const ihdrBox = jp2hBox && findBox(input, "ihdr", jp2hBox.offset + 8);
    if (ihdrBox) {
      return {
        height: readUInt32BE(input, ihdrBox.offset + 8),
        width: readUInt32BE(input, ihdrBox.offset + 12)
      };
    }
    throw new TypeError("Unsupported JPEG 2000 format");
  }
};

const EXIF_MARKER = "45786966";
const APP1_DATA_SIZE_BYTES = 2;
const EXIF_HEADER_BYTES = 6;
const TIFF_BYTE_ALIGN_BYTES = 2;
const BIG_ENDIAN_BYTE_ALIGN = "4d4d";
const LITTLE_ENDIAN_BYTE_ALIGN = "4949";
const IDF_ENTRY_BYTES = 12;
const NUM_DIRECTORY_ENTRIES_BYTES = 2;
function isEXIF(input) {
  return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
  return {
    height: readUInt16BE(input, index),
    width: readUInt16BE(input, index + 2)
  };
}
function extractOrientation(exifBlock, isBigEndian) {
  const idfOffset = 8;
  const offset = EXIF_HEADER_BYTES + idfOffset;
  const idfDirectoryEntries = readUInt(exifBlock, 16, offset, isBigEndian);
  for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
    const start = offset + NUM_DIRECTORY_ENTRIES_BYTES + directoryEntryNumber * IDF_ENTRY_BYTES;
    const end = start + IDF_ENTRY_BYTES;
    if (start > exifBlock.length) {
      return;
    }
    const block = exifBlock.slice(start, end);
    const tagNumber = readUInt(block, 16, 0, isBigEndian);
    if (tagNumber === 274) {
      const dataFormat = readUInt(block, 16, 2, isBigEndian);
      if (dataFormat !== 3) {
        return;
      }
      const numberOfComponents = readUInt(block, 32, 4, isBigEndian);
      if (numberOfComponents !== 1) {
        return;
      }
      return readUInt(block, 16, 8, isBigEndian);
    }
  }
}
function validateExifBlock(input, index) {
  const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
  const byteAlign = toHexString(
    exifBlock,
    EXIF_HEADER_BYTES,
    EXIF_HEADER_BYTES + TIFF_BYTE_ALIGN_BYTES
  );
  const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
  const isLittleEndian = byteAlign === LITTLE_ENDIAN_BYTE_ALIGN;
  if (isBigEndian || isLittleEndian) {
    return extractOrientation(exifBlock, isBigEndian);
  }
}
function validateInput(input, index) {
  if (index > input.length) {
    throw new TypeError("Corrupt JPG, exceeded buffer limits");
  }
}
const JPG = {
  validate: (input) => toHexString(input, 0, 2) === "ffd8",
  calculate(input) {
    input = input.slice(4);
    let orientation;
    let next;
    while (input.length) {
      const i = readUInt16BE(input, 0);
      if (input[i] !== 255) {
        input = input.slice(i);
        continue;
      }
      if (isEXIF(input)) {
        orientation = validateExifBlock(input, i);
      }
      validateInput(input, i);
      next = input[i + 1];
      if (next === 192 || next === 193 || next === 194) {
        const size = extractSize(input, i + 5);
        if (!orientation) {
          return size;
        }
        return {
          height: size.height,
          orientation,
          width: size.width
        };
      }
      input = input.slice(i + 2);
    }
    throw new TypeError("Invalid JPG, no size found");
  }
};

const KTX = {
  validate: (input) => {
    const signature = toUTF8String(input, 1, 7);
    return ["KTX 11", "KTX 20"].includes(signature);
  },
  calculate: (input) => {
    const type = input[5] === 49 ? "ktx" : "ktx2";
    const offset = type === "ktx" ? 36 : 20;
    return {
      height: readUInt32LE(input, offset + 4),
      width: readUInt32LE(input, offset),
      type
    };
  }
};

const pngSignature = "PNG\r\n\n";
const pngImageHeaderChunkName = "IHDR";
const pngFriedChunkName = "CgBI";
const PNG = {
  validate(input) {
    if (pngSignature === toUTF8String(input, 1, 8)) {
      let chunkName = toUTF8String(input, 12, 16);
      if (chunkName === pngFriedChunkName) {
        chunkName = toUTF8String(input, 28, 32);
      }
      if (chunkName !== pngImageHeaderChunkName) {
        throw new TypeError("Invalid PNG");
      }
      return true;
    }
    return false;
  },
  calculate(input) {
    if (toUTF8String(input, 12, 16) === pngFriedChunkName) {
      return {
        height: readUInt32BE(input, 36),
        width: readUInt32BE(input, 32)
      };
    }
    return {
      height: readUInt32BE(input, 20),
      width: readUInt32BE(input, 16)
    };
  }
};

const PNMTypes = {
  P1: "pbm/ascii",
  P2: "pgm/ascii",
  P3: "ppm/ascii",
  P4: "pbm",
  P5: "pgm",
  P6: "ppm",
  P7: "pam",
  PF: "pfm"
};
const handlers = {
  default: (lines) => {
    let dimensions = [];
    while (lines.length > 0) {
      const line = lines.shift();
      if (line[0] === "#") {
        continue;
      }
      dimensions = line.split(" ");
      break;
    }
    if (dimensions.length === 2) {
      return {
        height: parseInt(dimensions[1], 10),
        width: parseInt(dimensions[0], 10)
      };
    } else {
      throw new TypeError("Invalid PNM");
    }
  },
  pam: (lines) => {
    const size = {};
    while (lines.length > 0) {
      const line = lines.shift();
      if (line.length > 16 || line.charCodeAt(0) > 128) {
        continue;
      }
      const [key, value] = line.split(" ");
      if (key && value) {
        size[key.toLowerCase()] = parseInt(value, 10);
      }
      if (size.height && size.width) {
        break;
      }
    }
    if (size.height && size.width) {
      return {
        height: size.height,
        width: size.width
      };
    } else {
      throw new TypeError("Invalid PAM");
    }
  }
};
const PNM = {
  validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
  calculate(input) {
    const signature = toUTF8String(input, 0, 2);
    const type = PNMTypes[signature];
    const lines = toUTF8String(input, 3).split(/[\r\n]+/);
    const handler = handlers[type] || handlers.default;
    return handler(lines);
  }
};

const PSD = {
  validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
  calculate: (input) => ({
    height: readUInt32BE(input, 14),
    width: readUInt32BE(input, 18)
  })
};

const svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
const extractorRegExps = {
  height: /\sheight=(['"])([^%]+?)\1/,
  root: svgReg,
  viewbox: /\sviewBox=(['"])(.+?)\1/i,
  width: /\swidth=(['"])([^%]+?)\1/
};
const INCH_CM = 2.54;
const units = {
  in: 96,
  cm: 96 / INCH_CM,
  em: 16,
  ex: 8,
  m: 96 / INCH_CM * 100,
  mm: 96 / INCH_CM / 10,
  pc: 96 / 72 / 12,
  pt: 96 / 72,
  px: 1
};
const unitsReg = new RegExp(
  `^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`
);
function parseLength(len) {
  const m = unitsReg.exec(len);
  if (!m) {
    return void 0;
  }
  return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
  const bounds = viewbox.split(" ");
  return {
    height: parseLength(bounds[3]),
    width: parseLength(bounds[2])
  };
}
function parseAttributes(root) {
  const width = extractorRegExps.width.exec(root);
  const height = extractorRegExps.height.exec(root);
  const viewbox = extractorRegExps.viewbox.exec(root);
  return {
    height: height && parseLength(height[2]),
    viewbox: viewbox && parseViewbox(viewbox[2]),
    width: width && parseLength(width[2])
  };
}
function calculateByDimensions(attrs) {
  return {
    height: attrs.height,
    width: attrs.width
  };
}
function calculateByViewbox(attrs, viewbox) {
  const ratio = viewbox.width / viewbox.height;
  if (attrs.width) {
    return {
      height: Math.floor(attrs.width / ratio),
      width: attrs.width
    };
  }
  if (attrs.height) {
    return {
      height: attrs.height,
      width: Math.floor(attrs.height * ratio)
    };
  }
  return {
    height: viewbox.height,
    width: viewbox.width
  };
}
const SVG = {
  // Scan only the first kilo-byte to speed up the check on larger files
  validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
  calculate(input) {
    const root = extractorRegExps.root.exec(toUTF8String(input));
    if (root) {
      const attrs = parseAttributes(root[0]);
      if (attrs.width && attrs.height) {
        return calculateByDimensions(attrs);
      }
      if (attrs.viewbox) {
        return calculateByViewbox(attrs, attrs.viewbox);
      }
    }
    throw new TypeError("Invalid SVG");
  }
};

const TGA = {
  validate(input) {
    return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
  },
  calculate(input) {
    return {
      height: readUInt16LE(input, 14),
      width: readUInt16LE(input, 12)
    };
  }
};

function readIFD(input, isBigEndian) {
  const ifdOffset = readUInt(input, 32, 4, isBigEndian);
  return input.slice(ifdOffset + 2);
}
function readValue(input, isBigEndian) {
  const low = readUInt(input, 16, 8, isBigEndian);
  const high = readUInt(input, 16, 10, isBigEndian);
  return (high << 16) + low;
}
function nextTag(input) {
  if (input.length > 24) {
    return input.slice(12);
  }
}
function extractTags(input, isBigEndian) {
  const tags = {};
  let temp = input;
  while (temp && temp.length) {
    const code = readUInt(temp, 16, 0, isBigEndian);
    const type = readUInt(temp, 16, 2, isBigEndian);
    const length = readUInt(temp, 32, 4, isBigEndian);
    if (code === 0) {
      break;
    } else {
      if (length === 1 && (type === 3 || type === 4)) {
        tags[code] = readValue(temp, isBigEndian);
      }
      temp = nextTag(temp);
    }
  }
  return tags;
}
function determineEndianness(input) {
  const signature = toUTF8String(input, 0, 2);
  if ("II" === signature) {
    return "LE";
  } else if ("MM" === signature) {
    return "BE";
  }
}
const signatures = [
  // '492049', // currently not supported
  "49492a00",
  // Little endian
  "4d4d002a"
  // Big Endian
  // '4d4d002a', // BigTIFF > 4GB. currently not supported
];
const TIFF = {
  validate: (input) => signatures.includes(toHexString(input, 0, 4)),
  calculate(input) {
    const isBigEndian = determineEndianness(input) === "BE";
    const ifdBuffer = readIFD(input, isBigEndian);
    const tags = extractTags(ifdBuffer, isBigEndian);
    const width = tags[256];
    const height = tags[257];
    if (!width || !height) {
      throw new TypeError("Invalid Tiff. Missing tags");
    }
    return { height, width };
  }
};

function calculateExtended(input) {
  return {
    height: 1 + readUInt24LE(input, 7),
    width: 1 + readUInt24LE(input, 4)
  };
}
function calculateLossless(input) {
  return {
    height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
    width: 1 + ((input[2] & 63) << 8 | input[1])
  };
}
function calculateLossy(input) {
  return {
    height: readInt16LE(input, 8) & 16383,
    width: readInt16LE(input, 6) & 16383
  };
}
const WEBP = {
  validate(input) {
    const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
    const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
    const vp8Header = "VP8" === toUTF8String(input, 12, 15);
    return riffHeader && webpHeader && vp8Header;
  },
  calculate(input) {
    const chunkHeader = toUTF8String(input, 12, 16);
    input = input.slice(20, 30);
    if (chunkHeader === "VP8X") {
      const extendedHeader = input[0];
      const validStart = (extendedHeader & 192) === 0;
      const validEnd = (extendedHeader & 1) === 0;
      if (validStart && validEnd) {
        return calculateExtended(input);
      } else {
        throw new TypeError("Invalid WebP");
      }
    }
    if (chunkHeader === "VP8 " && input[0] !== 47) {
      return calculateLossy(input);
    }
    const signature = toHexString(input, 3, 6);
    if (chunkHeader === "VP8L" && signature !== "9d012a") {
      return calculateLossless(input);
    }
    throw new TypeError("Invalid WebP");
  }
};

const typeHandlers = /* @__PURE__ */ new Map([
  ["bmp", BMP],
  ["cur", CUR],
  ["dds", DDS],
  ["gif", GIF],
  ["heif", HEIF],
  ["icns", ICNS],
  ["ico", ICO],
  ["j2c", J2C],
  ["jp2", JP2],
  ["jpg", JPG],
  ["ktx", KTX],
  ["png", PNG],
  ["pnm", PNM],
  ["psd", PSD],
  ["svg", SVG],
  ["tga", TGA],
  ["tiff", TIFF],
  ["webp", WEBP]
]);
const types = Array.from(typeHandlers.keys());

const firstBytes = /* @__PURE__ */ new Map([
  [56, "psd"],
  [66, "bmp"],
  [68, "dds"],
  [71, "gif"],
  [73, "tiff"],
  [77, "tiff"],
  [82, "webp"],
  [105, "icns"],
  [137, "png"],
  [255, "jpg"]
]);
function detector(input) {
  const byte = input[0];
  const type = firstBytes.get(byte);
  if (type && typeHandlers.get(type).validate(input)) {
    return type;
  }
  return types.find((fileType) => typeHandlers.get(fileType).validate(input));
}

function lookup(input) {
  const type = detector(input);
  if (typeof type !== "undefined") {
    const size = typeHandlers.get(type).calculate(input);
    if (size !== void 0) {
      size.type = size.type ?? type;
      return size;
    }
  }
  throw new TypeError("unsupported file type: " + type);
}

async function imageMetadata(data, src) {
  let result;
  try {
    result = lookup(data);
  } catch {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  if (!result.height || !result.width || !result.type) {
    throw new AstroError({
      ...NoImageMetadata,
      message: NoImageMetadata.message(src)
    });
  }
  const { width, height, type, orientation } = result;
  const isPortrait = (orientation || 0) >= 5;
  return {
    width: isPortrait ? height : width,
    height: isPortrait ? width : height,
    format: type,
    orientation
  };
}

async function inferRemoteSize(url) {
  const response = await fetch(url);
  if (!response.body || !response.ok) {
    throw new AstroError({
      ...FailedToFetchRemoteImageDimensions,
      message: FailedToFetchRemoteImageDimensions.message(url)
    });
  }
  const reader = response.body.getReader();
  let done, value;
  let accumulatedChunks = new Uint8Array();
  while (!done) {
    const readResult = await reader.read();
    done = readResult.done;
    if (done) break;
    if (readResult.value) {
      value = readResult.value;
      let tmp = new Uint8Array(accumulatedChunks.length + value.length);
      tmp.set(accumulatedChunks, 0);
      tmp.set(value, accumulatedChunks.length);
      accumulatedChunks = tmp;
      try {
        const dimensions = await imageMetadata(accumulatedChunks, url);
        if (dimensions) {
          await reader.cancel();
          return dimensions;
        }
      } catch {
      }
    }
  }
  throw new AstroError({
    ...NoImageMetadata,
    message: NoImageMetadata.message(url)
  });
}

async function getConfiguredImageService() {
  if (!globalThis?.astroAsset?.imageService) {
    const { default: service } = await import(
      // @ts-expect-error
      './sharp_BxgCI2TI.mjs'
    ).catch((e) => {
      const error = new AstroError(InvalidImageService);
      error.cause = e;
      throw error;
    });
    if (!globalThis.astroAsset) globalThis.astroAsset = {};
    globalThis.astroAsset.imageService = service;
    return service;
  }
  return globalThis.astroAsset.imageService;
}
async function getImage$1(options, imageConfig) {
  if (!options || typeof options !== "object") {
    throw new AstroError({
      ...ExpectedImageOptions,
      message: ExpectedImageOptions.message(JSON.stringify(options))
    });
  }
  if (typeof options.src === "undefined") {
    throw new AstroError({
      ...ExpectedImage,
      message: ExpectedImage.message(
        options.src,
        "undefined",
        JSON.stringify(options)
      )
    });
  }
  if (isImageMetadata(options)) {
    throw new AstroError(ExpectedNotESMImage);
  }
  const service = await getConfiguredImageService();
  const resolvedOptions = {
    ...options,
    src: await resolveSrc(options.src)
  };
  let originalWidth;
  let originalHeight;
  if (options.inferSize && isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
    const result = await inferRemoteSize(resolvedOptions.src);
    resolvedOptions.width ??= result.width;
    resolvedOptions.height ??= result.height;
    originalWidth = result.width;
    originalHeight = result.height;
    delete resolvedOptions.inferSize;
  }
  const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
  const clonedSrc = isESMImportedImage(resolvedOptions.src) ? (
    // @ts-expect-error - clone is a private, hidden prop
    resolvedOptions.src.clone ?? resolvedOptions.src
  ) : resolvedOptions.src;
  if (isESMImportedImage(clonedSrc)) {
    originalWidth = clonedSrc.width;
    originalHeight = clonedSrc.height;
  }
  if (originalWidth && originalHeight) {
    const aspectRatio = originalWidth / originalHeight;
    if (resolvedOptions.height && !resolvedOptions.width) {
      resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
    } else if (resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
    } else if (!resolvedOptions.width && !resolvedOptions.height) {
      resolvedOptions.width = originalWidth;
      resolvedOptions.height = originalHeight;
    }
  }
  resolvedOptions.src = clonedSrc;
  const layout = options.layout ?? imageConfig.layout ?? "none";
  if (resolvedOptions.priority) {
    resolvedOptions.loading ??= "eager";
    resolvedOptions.decoding ??= "sync";
    resolvedOptions.fetchpriority ??= "high";
    delete resolvedOptions.priority;
  } else {
    resolvedOptions.loading ??= "lazy";
    resolvedOptions.decoding ??= "async";
    resolvedOptions.fetchpriority ??= "auto";
  }
  if (layout !== "none") {
    resolvedOptions.widths ||= getWidths({
      width: resolvedOptions.width,
      layout,
      originalWidth,
      breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
    });
    resolvedOptions.sizes ||= getSizesAttribute({ width: resolvedOptions.width, layout });
    delete resolvedOptions.densities;
    resolvedOptions.style = addCSSVarsToStyle(
      {
        fit: cssFitValues.includes(resolvedOptions.fit ?? "") && resolvedOptions.fit,
        pos: resolvedOptions.position
      },
      resolvedOptions.style
    );
    resolvedOptions["data-astro-image"] = layout;
  }
  const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig) : resolvedOptions;
  const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig) : [];
  let imageURL = await service.getURL(validatedOptions, imageConfig);
  const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
  let srcSets = await Promise.all(
    srcSetTransforms.map(async (srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : await service.getURL(srcSet.transform, imageConfig),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    })
  );
  if (isLocalService(service) && globalThis.astroAsset.addStaticImage && !(isRemoteImage(validatedOptions.src) && imageURL === validatedOptions.src)) {
    const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
    imageURL = globalThis.astroAsset.addStaticImage(
      validatedOptions,
      propsToHash,
      originalFilePath
    );
    srcSets = srcSetTransforms.map((srcSet) => {
      return {
        transform: srcSet.transform,
        url: matchesValidatedTransform(srcSet.transform) ? imageURL : globalThis.astroAsset.addStaticImage(srcSet.transform, propsToHash, originalFilePath),
        descriptor: srcSet.descriptor,
        attributes: srcSet.attributes
      };
    });
  }
  return {
    rawOptions: resolvedOptions,
    options: validatedOptions,
    src: imageURL,
    srcSet: {
      values: srcSets,
      attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
    },
    attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig) : {}
  };
}

const $$Astro$4 = createAstro();
const $$Image = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Image;
  const props = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  if (typeof props.width === "string") {
    props.width = parseInt(props.width);
  }
  if (typeof props.height === "string") {
    props.height = parseInt(props.height);
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  if (layout !== "none") {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  const image = await getImage(props);
  const additionalAttributes = {};
  if (image.srcSet.values.length > 0) {
    additionalAttributes.srcset = image.srcSet.attribute;
  }
  const { class: className, ...attributes } = { ...additionalAttributes, ...image.attributes };
  return renderTemplate`${maybeRenderHead()}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/node_modules/astro/components/Image.astro", void 0);

const $$Astro$3 = createAstro();
const $$Picture = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Picture;
  const defaultFormats = ["webp"];
  const defaultFallbackFormat = "png";
  const specialFormatsFallback = ["gif", "svg", "jpg", "jpeg"];
  const { formats = defaultFormats, pictureAttributes = {}, fallbackFormat, ...props } = Astro2.props;
  if (props.alt === void 0 || props.alt === null) {
    throw new AstroError(ImageMissingAlt);
  }
  const scopedStyleClass = props.class?.match(/\bastro-\w{8}\b/)?.[0];
  if (scopedStyleClass) {
    if (pictureAttributes.class) {
      pictureAttributes.class = `${pictureAttributes.class} ${scopedStyleClass}`;
    } else {
      pictureAttributes.class = scopedStyleClass;
    }
  }
  const layout = props.layout ?? imageConfig.layout ?? "none";
  const useResponsive = layout !== "none";
  if (useResponsive) {
    props.layout ??= imageConfig.layout;
    props.fit ??= imageConfig.objectFit ?? "cover";
    props.position ??= imageConfig.objectPosition ?? "center";
  }
  for (const key in props) {
    if (key.startsWith("data-astro-cid")) {
      pictureAttributes[key] = props[key];
    }
  }
  const originalSrc = await resolveSrc(props.src);
  const optimizedImages = await Promise.all(
    formats.map(
      async (format) => await getImage({
        ...props,
        src: originalSrc,
        format,
        widths: props.widths,
        densities: props.densities
      })
    )
  );
  let resultFallbackFormat = fallbackFormat ?? defaultFallbackFormat;
  if (!fallbackFormat && isESMImportedImage(originalSrc) && specialFormatsFallback.includes(originalSrc.format)) {
    resultFallbackFormat = originalSrc.format;
  }
  const fallbackImage = await getImage({
    ...props,
    format: resultFallbackFormat,
    widths: props.widths,
    densities: props.densities
  });
  const imgAdditionalAttributes = {};
  const sourceAdditionalAttributes = {};
  if (props.sizes) {
    sourceAdditionalAttributes.sizes = props.sizes;
  }
  if (fallbackImage.srcSet.values.length > 0) {
    imgAdditionalAttributes.srcset = fallbackImage.srcSet.attribute;
  }
  const { class: className, ...attributes } = {
    ...imgAdditionalAttributes,
    ...fallbackImage.attributes
  };
  return renderTemplate`${maybeRenderHead()}<picture${spreadAttributes(pictureAttributes)}> ${Object.entries(optimizedImages).map(([_, image]) => {
    const srcsetAttribute = props.densities || !props.densities && !props.widths && !useResponsive ? `${image.src}${image.srcSet.values.length > 0 ? ", " + image.srcSet.attribute : ""}` : image.srcSet.attribute;
    return renderTemplate`<source${addAttribute(srcsetAttribute, "srcset")}${addAttribute(mime.lookup(image.options.format ?? image.src) ?? `image/${image.options.format}`, "type")}${spreadAttributes(sourceAdditionalAttributes)}>`;
  })}  <img${addAttribute(fallbackImage.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}> </picture>`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/node_modules/astro/components/Picture.astro", void 0);

const fontsMod = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$2 = createAstro();
const $$Font = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Font;
  const { internalConsumableMap } = fontsMod;
  if (!internalConsumableMap) {
    throw new AstroError(ExperimentalFontsNotEnabled);
  }
  const { cssVariable, preload = false } = Astro2.props;
  const data = internalConsumableMap.get(cssVariable);
  if (!data) {
    throw new AstroError({
      ...FontFamilyNotFound,
      message: FontFamilyNotFound.message(cssVariable)
    });
  }
  return renderTemplate`${preload && data.preloadData.map(({ url, type }) => renderTemplate`<link rel="preload"${addAttribute(url, "href")} as="font"${addAttribute(`font/${type}`, "type")} crossorigin>`)}<style>${unescapeHTML(data.css)}</style>`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/node_modules/astro/components/Font.astro", void 0);

const imageConfig = {"endpoint":{"route":"/_image"},"service":{"entrypoint":"astro/assets/services/sharp","config":{}},"domains":[],"remotePatterns":[],"responsiveStyles":false};
							const getImage = async (options) => await getImage$1(options, imageConfig);

const $$Astro$1 = createAstro();
const $$Pic = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Pic;
  const { src, alt, sizes, widths = [360, 560, 800, 1120, 1600, 1920], priority = false, eager = false, class: cls } = Astro2.props;
  const top = Math.min(src.width, Math.max(...widths));
  const set = [.../* @__PURE__ */ new Set([...widths.filter((w) => w < top), top])];
  const [avif, webp, jpg] = await Promise.all([
    getImage({ src, widths: set, format: "avif", quality: 52 }),
    getImage({ src, widths: set, format: "webp", quality: 72 }),
    getImage({ src, width: Math.min(top, 1120), format: "jpg", quality: 74 })
  ]);
  return renderTemplate`${maybeRenderHead()}<picture> <source type="image/avif"${addAttribute(avif.srcSet.attribute, "srcset")}${addAttribute(sizes, "sizes")}> <source type="image/webp"${addAttribute(webp.srcSet.attribute, "srcset")}${addAttribute(sizes, "sizes")}> <img${addAttribute(jpg.src, "src")}${addAttribute(alt, "alt")}${addAttribute(src.width, "width")}${addAttribute(src.height, "height")}${addAttribute(priority || eager ? "eager" : "lazy", "loading")}${addAttribute(priority ? "sync" : "async", "decoding")}${addAttribute(priority ? "high" : void 0, "fetchpriority")}${addAttribute(cls, "class")}> </picture>`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Pic.astro", void 0);

const vesna = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-vesna-b.C6dblUYS.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-vesna-b.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-vesna-b.jpg");
							return target[name];
						}
					});

const __vite_glob_0_14 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: vesna
}, Symbol.toStringTag, { value: 'Module' }));

const skelya = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-skelya.6q6EaoBL.jpg","width":1024,"height":572,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-skelya.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-skelya.jpg");
							return target[name];
						}
					});

const __vite_glob_0_9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: skelya
}, Symbol.toStringTag, { value: 'Module' }));

const mriya = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-mriya.BT2hppfh.jpg","width":1024,"height":578,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-mriya.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-mriya.jpg");
							return target[name];
						}
					});

const __vite_glob_0_4 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: mriya
}, Symbol.toStringTag, { value: 'Module' }));

const $$Hero = createComponent(($$result, $$props, $$slots) => {
  const pics = { s: { slug: "villa-vesna-b", img: vesna }, m: { slug: "villa-skelya", img: skelya }, l: { slug: "villa-mriya", img: mriya } };
  const steps = areaGroups.map((g) => {
    const house = houses.find((h) => h.slug === pics[g.id].slug);
    return { ...g, house, img: pics[g.id].img, count: houses.filter((h) => h.areaGroup === g.id).length, side: Math.sqrt(house.area) };
  });
  const total = steps.reduce((n, s) => n + s.side, 0);
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "hero", "rec": "R-001,R-002", "class": "hero", "labelledby": "hero-title", "data-astro-cid-bbe6dxrz": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="text container" data-astro-cid-bbe6dxrz> <h1 id="hero-title" data-rec="R-001,SEO-R001" data-astro-cid-bbe6dxrz><span class="l1" data-astro-cid-bbe6dxrz>Будинок із власною ділянкою</span> <span class="l2" data-astro-cid-bbe6dxrz>за 15 хвилин від центру Івано-Франківська</span></h1> <p class="lead" data-astro-cid-bbe6dxrz>Котеджне містечко OZON Village у Чернієві: 17&nbsp;проєктів, охорона 24/7, розтермінування 12&nbsp;місяців.</p> <a class="btn" href="#budynky" data-astro-cid-bbe6dxrz>Підібрати будинок</a> </div> <ul class="street" role="list" data-astro-cid-bbe6dxrz> ${steps.map((s) => renderTemplate`<li${addAttribute(`step step--${s.id}`, "class")}${addAttribute(`--s:${s.side.toFixed(4)}`, "style")} data-astro-cid-bbe6dxrz> <a href="#budynky"${addAttribute(s.id, "data-pick-area")} data-astro-cid-bbe6dxrz> <span class="label" data-astro-cid-bbe6dxrz> <span class="visually-hidden" data-astro-cid-bbe6dxrz>Показати будинки </span><span class="range" data-astro-cid-bbe6dxrz>${s.hero}</span><span class="visually-hidden" data-astro-cid-bbe6dxrz>, </span> <span class="count" data-astro-cid-bbe6dxrz>${projects(s.count)}</span> </span> <span class="frame" data-astro-cid-bbe6dxrz>${renderComponent($$result2, "Pic", $$Pic, { "src": s.img, "alt": `${s.house.name}, ${s.house.area} \u043C\xB2, \u0432\u0456\u0437\u0443\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u044F \u0444\u0430\u0441\u0430\u0434\u0443`, "sizes": `(min-width: 43.75rem) ${Math.ceil(s.side / total * 118)}vw, ${Math.round(s.side * 4.36)}vw`, "widths": [360, 480, 640, 840, 1024], "priority": s.id === "l", "eager": true, "data-astro-cid-bbe6dxrz": true })}</span> </a> </li>`)} </ul> <p class="note" data-astro-cid-bbe6dxrz>Візуалізації. Розмір кадру відповідає площі будинку.</p> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Hero.astro", void 0);

const villaComfort = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-comfort.Bc44uXwH.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-comfort.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-comfort.jpg");
							return target[name];
						}
					});

const __vite_glob_0_0 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaComfort
}, Symbol.toStringTag, { value: 'Module' }));

const villaGrande = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-grande.TvfPnlGJ.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-grande.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-grande.jpg");
							return target[name];
						}
					});

const __vite_glob_0_1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaGrande
}, Symbol.toStringTag, { value: 'Module' }));

const villaHarmonia = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-harmonia.CKkWYqzh.jpg","width":1024,"height":579,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-harmonia.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-harmonia.jpg");
							return target[name];
						}
					});

const __vite_glob_0_2 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaHarmonia
}, Symbol.toStringTag, { value: 'Module' }));

const villaKlen = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-klen._yyZFsPN.jpg","width":931,"height":524,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-klen.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-klen.jpg");
							return target[name];
						}
					});

const __vite_glob_0_3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaKlen
}, Symbol.toStringTag, { value: 'Module' }));

const villaNebokray = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-nebokray.D4CYnLgI.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-nebokray.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-nebokray.jpg");
							return target[name];
						}
					});

const __vite_glob_0_5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaNebokray
}, Symbol.toStringTag, { value: 'Module' }));

const villaOberih = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-oberih.BjgusBSn.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-oberih.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-oberih.jpg");
							return target[name];
						}
					});

const __vite_glob_0_6 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaOberih
}, Symbol.toStringTag, { value: 'Module' }));

const villaProstir = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-prostir.jVKaGQ-w.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-prostir.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-prostir.jpg");
							return target[name];
						}
					});

const __vite_glob_0_7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaProstir
}, Symbol.toStringTag, { value: 'Module' }));

const villaRosa = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-rosa.hH7MtH1h.jpg","width":1024,"height":572,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-rosa.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-rosa.jpg");
							return target[name];
						}
					});

const __vite_glob_0_8 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaRosa
}, Symbol.toStringTag, { value: 'Module' }));

const villaSpokiy = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-spokiy.JkPuKKLy.jpg","width":1024,"height":572,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-spokiy.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-spokiy.jpg");
							return target[name];
						}
					});

const __vite_glob_0_10 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaSpokiy
}, Symbol.toStringTag, { value: 'Module' }));

const villaStep = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-step.BK2C4USR.jpg","width":1024,"height":572,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-step.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-step.jpg");
							return target[name];
						}
					});

const __vite_glob_0_11 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaStep
}, Symbol.toStringTag, { value: 'Module' }));

const villaSvitanok = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-svitanok.BKUkwuMM.jpg","width":1024,"height":579,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-svitanok.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-svitanok.jpg");
							return target[name];
						}
					});

const __vite_glob_0_12 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaSvitanok
}, Symbol.toStringTag, { value: 'Module' }));

const villaTysha = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-tysha.BtOPftF8.jpg","width":1024,"height":572,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-tysha.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-tysha.jpg");
							return target[name];
						}
					});

const __vite_glob_0_13 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaTysha
}, Symbol.toStringTag, { value: 'Module' }));

const villaZahid = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-zahid.B1DFO6y3.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-zahid.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-zahid.jpg");
							return target[name];
						}
					});

const __vite_glob_0_15 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaZahid
}, Symbol.toStringTag, { value: 'Module' }));

const villaZlahoda = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/villa-zlahoda.DKy8RPTA.jpg","width":1024,"height":576,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-zlahoda.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/houses/villa-zlahoda.jpg");
							return target[name];
						}
					});

const __vite_glob_0_16 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: villaZlahoda
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro = createAstro();
const $$FutureLink = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$FutureLink;
  const { note, class: cls } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<span${addAttribute(["future-link", cls], "class:list")} role="link" aria-disabled="true" tabindex="0"> <span class="future-link__text">${renderSlot($$result, $$slots["default"])}</span> <span class="future-link__note" aria-hidden="true">${note}</span> <span class="visually-hidden">(${note})</span> </span> `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/FutureLink.astro", void 0);

const $$Houses = createComponent(($$result, $$props, $$slots) => {
  const files = /* #__PURE__ */ Object.assign({"../assets/houses/villa-comfort.jpg": __vite_glob_0_0,"../assets/houses/villa-grande.jpg": __vite_glob_0_1,"../assets/houses/villa-harmonia.jpg": __vite_glob_0_2,"../assets/houses/villa-klen.jpg": __vite_glob_0_3,"../assets/houses/villa-mriya.jpg": __vite_glob_0_4,"../assets/houses/villa-nebokray.jpg": __vite_glob_0_5,"../assets/houses/villa-oberih.jpg": __vite_glob_0_6,"../assets/houses/villa-prostir.jpg": __vite_glob_0_7,"../assets/houses/villa-rosa.jpg": __vite_glob_0_8,"../assets/houses/villa-skelya.jpg": __vite_glob_0_9,"../assets/houses/villa-spokiy.jpg": __vite_glob_0_10,"../assets/houses/villa-step.jpg": __vite_glob_0_11,"../assets/houses/villa-svitanok.jpg": __vite_glob_0_12,"../assets/houses/villa-tysha.jpg": __vite_glob_0_13,"../assets/houses/villa-vesna-b.jpg": __vite_glob_0_14,"../assets/houses/villa-zahid.jpg": __vite_glob_0_15,"../assets/houses/villa-zlahoda.jpg": __vite_glob_0_16});
  const img = (slug) => files[`../assets/houses/${slug}.jpg`].default;
  const n = houses.length;
  const filters = [
    { name: "area", legend: "\u041F\u043B\u043E\u0449\u0430", options: areaGroups.map((g) => ({ value: g.id, text: g.label, count: houses.filter((h) => h.areaGroup === g.id).length })) },
    { name: "beds", legend: "\u0421\u043F\u0430\u043B\u044C\u043D\u0456", options: [2, 3, 5].map((b) => ({ value: String(b), text: String(b), count: houses.filter((h) => h.beds === b).length })) },
    { name: "plot", legend: "\u0414\u0456\u043B\u044F\u043D\u043A\u0430", options: [{ value: "std", text: "\u0414\u043E 10 \u0430\u0440" }, { value: "big", text: "10\u201325 \u0430\u0440" }].map((o) => ({ ...o, count: houses.filter((h) => h.plotGroup === o.value).length })) }
  ];
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "budynky", "rec": "R-003,R-004,R-006", "class": "houses", "labelledby": "houses-title", "data-astro-cid-2fnmi6up": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-2fnmi6up> <h2 id="houses-title" data-astro-cid-2fnmi6up>17 проєктів від&nbsp;149 до&nbsp;406&nbsp;м²</h2> <p class="lead intro" data-astro-cid-2fnmi6up>Розмір кадру відповідає площі будинку: більший кадр, більший дім.</p> <div class="filter" role="group" aria-label="Підбір будинку" data-filter data-astro-cid-2fnmi6up> ${filters.map((f) => renderTemplate`<fieldset${addAttribute(`group group--${f.name}`, "class")} data-astro-cid-2fnmi6up> <legend data-astro-cid-2fnmi6up>${f.legend}</legend> <div class="options" data-astro-cid-2fnmi6up> ${[{ value: "", text: "\u0423\u0441\u0456", count: n }, ...f.options].map((o) => renderTemplate`<span class="option" data-astro-cid-2fnmi6up> <input type="radio"${addAttribute(f.name, "name")}${addAttribute(`${f.name}-${o.value || "all"}`, "id")}${addAttribute(o.value, "value")}${addAttribute(o.value === "", "checked")} autocomplete="off" data-astro-cid-2fnmi6up> <label${addAttribute(`${f.name}-${o.value || "all"}`, "for")} data-astro-cid-2fnmi6up> ${renderComponent($$result2, "Icon", $$Icon, { "name": "check", "size": 12, "class": "tick", "data-astro-cid-2fnmi6up": true })} ${f.name === "beds" && o.value ? renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-2fnmi6up": true }, { "default": ($$result3) => renderTemplate`<span aria-hidden="true" data-astro-cid-2fnmi6up>${o.text}</span><span class="visually-hidden" data-astro-cid-2fnmi6up>${bedrooms(Number(o.value))}</span>` })}` : o.text}<span class="visually-hidden" data-astro-cid-2fnmi6up>, ${projects(o.count)}</span> </label> </span>`)} </div> </fieldset>`)} </div> <div class="status" data-astro-cid-2fnmi6up> <p class="found" aria-live="polite" aria-atomic="true" data-found data-astro-cid-2fnmi6up>Знайдено 17 із 17 проєктів</p> <button class="link reset" type="button" data-reset hidden data-astro-cid-2fnmi6up>Скинути</button> <p class="kind" data-astro-cid-2fnmi6up>Візуалізації</p> </div> <div class="wrap" data-astro-cid-2fnmi6up> <div class="street" data-astro-cid-2fnmi6up> <ul role="list" class="list" data-list data-astro-cid-2fnmi6up> ${houses.map((h) => renderTemplate`<li class="house"${addAttribute(h.areaGroup, "data-area")}${addAttribute(h.beds, "data-beds")}${addAttribute(h.plotGroup, "data-plot")}${addAttribute(`--s:${Math.sqrt(h.area).toFixed(4)}`, "style")} data-astro-cid-2fnmi6up> <div class="frame" data-astro-cid-2fnmi6up> ${renderComponent($$result2, "Pic", $$Pic, { "src": img(h.slug), "alt": `${h.name}, ${h.area} \u043C\xB2, \u0432\u0456\u0437\u0443\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u044F \u0444\u0430\u0441\u0430\u0434\u0443`, "widths": [280, 440, 640, 860], "sizes": `(min-width: 68.75rem) ${Math.round(Math.sqrt(h.area) * 21.2)}px, (min-width: 43.75rem) ${(Math.sqrt(h.area) * 2).toFixed(1)}vw, ${(Math.sqrt(h.area) * 2.564).toFixed(1)}vw`, "data-astro-cid-2fnmi6up": true })} </div> <div class="data" data-astro-cid-2fnmi6up> <h3 data-astro-cid-2fnmi6up><span class="area" data-astro-cid-2fnmi6up>${h.area}&nbsp;м²</span> <span class="name" data-astro-cid-2fnmi6up>${h.name}</span></h3> <p class="meta" data-astro-cid-2fnmi6up><span data-astro-cid-2fnmi6up>${bedrooms(h.beds)}<span class="comma" data-astro-cid-2fnmi6up>,</span></span> <span data-astro-cid-2fnmi6up>ділянка&nbsp;${h.plot}&nbsp;ар</span></p> <a class="link"${addAttribute(ask.house(h), "href")} target="_blank" rel="noopener" data-astro-cid-2fnmi6up>Запитати<span class="long" data-astro-cid-2fnmi6up>&nbsp;про цей будинок</span><span class="visually-hidden" data-astro-cid-2fnmi6up>: ${h.name}, ${h.area} м²</span></a> </div> </li>`)} </ul> <div class="tail" data-tail data-astro-cid-2fnmi6up> <button class="btn btn--line more" type="button" data-more hidden data-astro-cid-2fnmi6up>Показати ще 9</button> <div class="plots" data-astro-cid-2fnmi6up> <p data-astro-cid-2fnmi6up>Які ділянки вільні зараз, підкаже <a${addAttribute(ask.plots, "href")} target="_blank" rel="noopener" data-astro-cid-2fnmi6up>відділ продажу</a>.</p> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-2fnmi6up": true }, { "default": ($$result3) => renderTemplate`Генплан зі статусами` })} </div> </div> </div> <div class="empty" data-empty hidden data-astro-cid-2fnmi6up> <p class="empty__text" data-astro-cid-2fnmi6up>За цими параметрами проєктів немає</p> <div class="empty__actions" data-astro-cid-2fnmi6up> <button class="btn btn--line" type="button" data-reset-empty data-astro-cid-2fnmi6up>Скинути</button> <a class="link"${addAttribute(ask.general, "href")} target="_blank" rel="noopener" data-astro-cid-2fnmi6up>Написати менеджеру</a> </div> </div> </div> </div> ` })}  ${renderScript($$result, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Houses.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Houses.astro", void 0);

const nebokray = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/nebokray.Bl6hrRQR.jpg","width":1920,"height":1080,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/nebokray.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/nebokray.jpg");
							return target[name];
						}
					});

const $$Terms = createComponent(($$result, $$props, $$slots) => {
  const included = ["\u041C\u043E\u0449\u0435\u043D\u043D\u044F", "\u0422\u0435\u0440\u0430\u0441\u043D\u0430 \u0434\u043E\u0448\u043A\u0430", "\u041E\u0433\u043E\u0440\u043E\u0436\u0430 \u0439 \u0432\u043E\u0440\u043E\u0442\u0430 \u0437 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u043A\u043E\u044E", "\u041F\u0456\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043D\u044F 20\xA0\u043A\u0412\u0442"];
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "umovy", "class": "terms", "labelledby": "terms-title", "data-astro-cid-pxpnw4cg": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="top" data-astro-cid-pxpnw4cg> <div class="copy" data-astro-cid-pxpnw4cg> <h2 id="terms-title" data-astro-cid-pxpnw4cg>Розтермінування на&nbsp;12&nbsp;місяців</h2> <div class="price" data-astro-cid-pxpnw4cg> <p class="lead" data-astro-cid-pxpnw4cg>Вартість обраного будинку уточнюйте<br data-astro-cid-pxpnw4cg>у&nbsp;відділі продажу: у&nbsp;WhatsApp<br data-astro-cid-pxpnw4cg>або&nbsp;телефоном.</p> <a class="btn"${addAttribute(ask.price, "href")} target="_blank" rel="noopener" data-astro-cid-pxpnw4cg>Дізнатися вартість</a> </div> </div> <figure data-astro-cid-pxpnw4cg> ${renderComponent($$result2, "Pic", $$Pic, { "src": nebokray, "alt": "VILLA NEBOKRAY, \u0432\u0456\u0437\u0443\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u044F: \u0431\u0443\u0434\u0438\u043D\u043E\u043A \u0456\u0437 \u0442\u0435\u0440\u0430\u0441\u043E\u044E, \u043C\u043E\u0449\u0435\u043D\u043D\u044F\u043C \u0456 \u0441\u0430\u0434\u043E\u043C", "sizes": "(min-width: 68.75rem) 60vw, 100vw", "data-astro-cid-pxpnw4cg": true })} <figcaption data-astro-cid-pxpnw4cg>VILLA NEBOKRAY, візуалізація</figcaption> </figure> </div> <div class="example container" data-astro-cid-pxpnw4cg> <div data-astro-cid-pxpnw4cg> <h3 data-astro-cid-pxpnw4cg>Що входить у&nbsp;вартість VILLA&nbsp;NEBOKRAY</h3> <p class="muted" data-astro-cid-pxpnw4cg>Це приклад одного проєкту. Комплектацію інших будинків уточнюйте.</p> </div> <ul role="list" data-astro-cid-pxpnw4cg>${included.map((t) => renderTemplate`<li data-astro-cid-pxpnw4cg>${t}</li>`)}</ul> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Terms.astro", void 0);

const pool = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/pool.BgJUmt21.jpg","width":1920,"height":1072,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/pool.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/pool.jpg");
							return target[name];
						}
					});

const playground = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/playground.CfR_zpuZ.jpg","width":804,"height":1072,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/playground.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/playground.jpg");
							return target[name];
						}
					});

const alley = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/alley.DtalhAGX.jpg","width":1920,"height":823,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/alley.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/alley.jpg");
							return target[name];
						}
					});

const $$Town = createComponent(($$result, $$props, $$slots) => {
  const months = ["\u0441\u0456\u0447", "\u043B\u044E\u0442", "\u0431\u0435\u0440", "\u043A\u0432\u0456", "\u0442\u0440\u0430", "\u0447\u0435\u0440", "\u043B\u0438\u043F", "\u0441\u0435\u0440", "\u0432\u0435\u0440", "\u0436\u043E\u0432", "\u043B\u0438\u0441", "\u0433\u0440\u0443"];
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "mistechko", "rec": "R-004", "class": "town", "labelledby": "town-title", "data-astro-cid-ns4nawfh": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-ns4nawfh> <div class="head" data-astro-cid-ns4nawfh> <h2 id="town-title" data-astro-cid-ns4nawfh>Басейн, корт і&nbsp;охорона всередині містечка</h2> <p class="lead" data-astro-cid-ns4nawfh>Охорона та відеонагляд працюють 24/7.</p> </div> <div class="spread" data-astro-cid-ns4nawfh> <figure class="pool" data-astro-cid-ns4nawfh> ${renderComponent($$result2, "Pic", $$Pic, { "src": pool, "alt": "\u0412\u0456\u0437\u0443\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u044F \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E\u0433\u043E \u0431\u0430\u0441\u0435\u0439\u043D\u0443 \u0437 \u043B\u0435\u0436\u0430\u043A\u0430\u043C\u0438 \u0442\u0430 \u0437\u0435\u043B\u0435\u043D\u043E\u044E \u043E\u0433\u043E\u0440\u043E\u0436\u0435\u044E", "sizes": "(min-width: 90rem) 912px, (min-width: 43.75rem) 65vw, 94vw", "data-astro-cid-ns4nawfh": true })} <figcaption data-astro-cid-ns4nawfh>Візуалізація</figcaption> </figure> <div class="season" data-astro-cid-ns4nawfh> <p class="season__title" data-astro-cid-ns4nawfh>Відкритий басейн із підігрівом: з&nbsp;травня до&nbsp;вересня.</p> <ol class="year" aria-hidden="true" data-astro-cid-ns4nawfh>${months.map((m, i) => renderTemplate`<li${addAttribute({ on: i >= 4 && i <= 8 }, "class:list")} data-astro-cid-ns4nawfh>${m}</li>`)}</ol> </div> <figure class="kids" data-astro-cid-ns4nawfh> ${renderComponent($$result2, "Pic", $$Pic, { "src": playground, "alt": "\u0412\u0456\u0437\u0443\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u044F \u0434\u0438\u0442\u044F\u0447\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0441\u0443: \u0433\u0456\u0440\u043A\u0430, \u043F\u0456\u0441\u043E\u0447\u043D\u0438\u0446\u044F, \u0431\u0430\u0442\u0443\u0442 \u0456 \u043C\u0456\u0441\u0442\u043A\u0438", "sizes": "(min-width: 90rem) 448px, (min-width: 43.75rem) 32vw, 78vw", "widths": [360, 560, 804], "data-astro-cid-ns4nawfh": true })} <figcaption data-astro-cid-ns4nawfh>Візуалізація</figcaption> <p class="kids__text" data-astro-cid-ns4nawfh>Дитячий ігровий комплекс, вуличні тренажери та&nbsp;корт.</p> </figure> </div> <figure class="alley" data-astro-cid-ns4nawfh> ${renderComponent($$result2, "Pic", $$Pic, { "src": alley, "alt": "\u041F\u0440\u043E\u0433\u0443\u043B\u044F\u043D\u043A\u043E\u0432\u0430 \u0430\u043B\u0435\u044F \u043C\u0456\u0441\u0442\u0435\u0447\u043A\u0430 \u0437 \u043C\u043E\u043B\u043E\u0434\u0438\u043C\u0438 \u0441\u043E\u0441\u043D\u0430\u043C\u0438 \u0442\u0430 \u0433\u0430\u0437\u043E\u043D\u043E\u043C", "sizes": "(min-width: 90rem) 1376px, 95vw", "data-astro-cid-ns4nawfh": true })} <figcaption data-astro-cid-ns4nawfh>${PHOTO_DATE}</figcaption> </figure> <div class="foot" data-astro-cid-ns4nawfh> <p data-astro-cid-ns4nawfh>Власні свердловини з&nbsp;насосною станцією, очисні споруди й&nbsp;трансформаторна підстанція.</p> <a class="btn"${addAttribute(ask.visit, "href")} target="_blank" rel="noopener" data-astro-cid-ns4nawfh>Домовитися про перегляд</a> </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Town.astro", void 0);

const street = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/street.Dm9wSTXR.jpg","width":1707,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/street.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/street.jpg");
							return target[name];
						}
					});

const $$Road = createComponent(($$result, $$props, $$slots) => {
  const points = [
    { min: 0, name: "OZON Village" },
    { min: 3, name: "\u0410\u0417\u0421" },
    { min: 8, name: "\u0421\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442" },
    { min: 10, name: "\u0428\u043A\u043E\u043B\u0430 \u0439 \u0441\u0430\u0434\u043E\u043A" },
    { min: 12, name: "\u041F\u0430\u0440\u043A \u0428\u0435\u0432\u0447\u0435\u043D\u043A\u0430" },
    { min: 14, name: "\u041E\u0444\u0456\u0441 OZON" },
    { min: 15, name: "\u0426\u0435\u043D\u0442\u0440" }
  ];
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "doroha", "rec": "R-004", "class": "road", "labelledby": "road-title", "data-astro-cid-3g5ukcaj": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-3g5ukcaj> <div class="top" data-astro-cid-3g5ukcaj> <figure data-astro-cid-3g5ukcaj> ${renderComponent($$result2, "Pic", $$Pic, { "src": street, "alt": "\u0412\u0443\u043B\u0438\u0446\u044F \u043C\u0456\u0441\u0442\u0435\u0447\u043A\u0430 OZON Village \u0456\u0437 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u043C\u0438 \u0431\u0443\u0434\u0438\u043D\u043A\u0430\u043C\u0438", "sizes": "(min-width: 90rem) 564px, (min-width: 43.75rem) 40vw, 95vw", "data-astro-cid-3g5ukcaj": true })} <figcaption data-astro-cid-3g5ukcaj>${PHOTO_DATE}</figcaption> </figure> <div class="copy" data-astro-cid-3g5ukcaj> <h2 id="road-title" data-astro-cid-3g5ukcaj>До центру міста 15&nbsp;хвилин</h2> <a class="btn"${addAttribute(mapRoute, "href")} target="_blank" rel="noopener" data-astro-cid-3g5ukcaj>Прокласти маршрут<span class="visually-hidden" data-astro-cid-3g5ukcaj> на карті, нова вкладка</span></a> </div> </div> <ol class="line" role="list" data-reveal data-astro-cid-3g5ukcaj> ${points.map((p, i) => renderTemplate`<li${addAttribute(["point", i % 2 ? "point--below" : "point--above", { "point--first": i === 0, "point--last": i === points.length - 1 }], "class:list")}${addAttribute(`--m:${p.min};--i:${i}`, "style")} data-astro-cid-3g5ukcaj> <span class="name" data-astro-cid-3g5ukcaj>${p.name}</span> <span class="min" data-astro-cid-3g5ukcaj>${p.min}&nbsp;<span class="unit" data-astro-cid-3g5ukcaj>${p.min === 0 ? "\u0445\u0432" : renderTemplate`${renderComponent($$result2, "Fragment", Fragment, { "data-astro-cid-3g5ukcaj": true }, { "default": ($$result3) => renderTemplate`<span aria-hidden="true" data-astro-cid-3g5ukcaj>хв</span><span class="visually-hidden" data-astro-cid-3g5ukcaj>${plural(p.min, "\u0445\u0432\u0438\u043B\u0438\u043D\u0430", "\u0445\u0432\u0438\u043B\u0438\u043D\u0438", "\u0445\u0432\u0438\u043B\u0438\u043D")}</span>` })}`}</span></span> </li>`)} </ol> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Road.astro", void 0);

const gateRender = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/gate-render.DPx-IS3p.jpg","width":1382,"height":1072,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/gate-render.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/town/gate-render.jpg");
							return target[name];
						}
					});

const gatePhoto = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/gate-photo.CRxfbgQY.jpg","width":1920,"height":1072,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/gate-photo.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/gate-photo.jpg");
							return target[name];
						}
					});

const ready = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/house-ready.Bl09mr42.jpg","width":1920,"height":1281,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/house-ready.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/house-ready.jpg");
							return target[name];
						}
					});

const gable = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/house-gable.X4sn6jVT.jpg","width":1018,"height":1232,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/house-gable.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/house-gable.jpg");
							return target[name];
						}
					});

const row = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/houses-row.C60S0eaC.jpg","width":1920,"height":1280,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/houses-row.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/houses-row.jpg");
							return target[name];
						}
					});

const frame = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/house-progress.HFVlAaJt.jpg","width":1920,"height":1281,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/house-progress.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/house-progress.jpg");
							return target[name];
						}
					});

const $$Progress = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "khid", "rec": "R-005", "class": "progress", "labelledby": "progress-title", "data-astro-cid-zda6s4wl": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-zda6s4wl> <div class="head" data-astro-cid-zda6s4wl> <h2 id="progress-title" data-astro-cid-zda6s4wl>Порівняйте в’їзд із&nbsp;візуалізацією</h2> <p data-astro-cid-zda6s4wl>У&nbsp;2025&nbsp;році завершено оздоблення в’їзної групи, полив відпочинкової зони та&nbsp;водомірний вузол насосної підстанції.</p> </div> <div class="pair" data-astro-cid-zda6s4wl> <figure data-astro-cid-zda6s4wl> ${renderComponent($$result2, "Pic", $$Pic, { "src": gateRender, "alt": "\u0412\u2019\u0457\u0437\u043D\u0430 \u0433\u0440\u0443\u043F\u0430 \u043D\u0430 \u0432\u0456\u0437\u0443\u0430\u043B\u0456\u0437\u0430\u0446\u0456\u0457: \u0431\u0456\u043B\u0438\u0439 \u043D\u0430\u0432\u0456\u0441, \u0432\u043E\u0440\u043E\u0442\u0430 \u0456 \u043F\u043E\u0441\u0442 \u043E\u0445\u043E\u0440\u043E\u043D\u0438", "sizes": "(min-width: 90rem) 570px, (min-width: 43.75rem) 40vw, 95vw", "data-astro-cid-zda6s4wl": true })} <figcaption data-astro-cid-zda6s4wl>Візуалізація</figcaption> </figure> <figure data-reveal class="fact" data-astro-cid-zda6s4wl> <div class="open" data-astro-cid-zda6s4wl>${renderComponent($$result2, "Pic", $$Pic, { "src": gatePhoto, "alt": "\u0422\u0430 \u0441\u0430\u043C\u0430 \u0432\u2019\u0457\u0437\u043D\u0430 \u0433\u0440\u0443\u043F\u0430 \u043D\u0430 \u0444\u043E\u0442\u043E: \u043D\u0430\u0432\u0456\u0441, \u0432\u043E\u0440\u043E\u0442\u0430, \u043F\u043E\u0441\u0442 \u043E\u0445\u043E\u0440\u043E\u043D\u0438 \u0456 \u0491\u0440\u0443\u043D\u0442\u043E\u0432\u0438\u0439 \u043F\u0456\u0434\u2019\u0457\u0437\u0434", "sizes": "(min-width: 90rem) 792px, (min-width: 43.75rem) 56vw, 95vw", "data-astro-cid-zda6s4wl": true })}</div> <figcaption data-astro-cid-zda6s4wl>${PHOTO_DATE}</figcaption> </figure> </div> <figure class="site" data-astro-cid-zda6s4wl> <div class="shots" data-astro-cid-zda6s4wl> ${renderComponent($$result2, "Pic", $$Pic, { "class": "a", "src": ready, "alt": "\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u0439 \u0431\u0443\u0434\u0438\u043D\u043E\u043A \u0456\u0437 \u0442\u0435\u043C\u043D\u0438\u043C \u0444\u0430\u043B\u044C\u0446\u0435\u0432\u0438\u043C \u0434\u0430\u0445\u043E\u043C \u0456 \u0433\u0430\u0440\u0430\u0436\u0435\u043C", "sizes": "(min-width: 90rem) 668px, (min-width: 43.75rem) 48vw, 95vw", "data-astro-cid-zda6s4wl": true })} ${renderComponent($$result2, "Pic", $$Pic, { "class": "b", "src": gable, "alt": "\u0414\u0432\u043E\u043F\u043E\u0432\u0435\u0440\u0445\u043E\u0432\u0438\u0439 \u0431\u0443\u0434\u0438\u043D\u043E\u043A \u0456\u0437 \u0431\u0430\u043B\u043A\u043E\u043D\u043E\u043C \u0456 \u0434\u0435\u0440\u0435\u0432\u2019\u044F\u043D\u0438\u043C \u043E\u0437\u0434\u043E\u0431\u043B\u0435\u043D\u043D\u044F\u043C", "sizes": "(min-width: 90rem) 356px, (min-width: 43.75rem) 26vw, 95vw", "widths": [360, 560, 800, 1018], "data-astro-cid-zda6s4wl": true })} ${renderComponent($$result2, "Pic", $$Pic, { "class": "c", "src": row, "alt": "\u0420\u044F\u0434 \u0431\u0443\u0434\u0438\u043D\u043A\u0456\u0432 \u0443\u0437\u0434\u043E\u0432\u0436 \u0432\u0443\u043B\u0438\u0446\u0456 \u043C\u0456\u0441\u0442\u0435\u0447\u043A\u0430", "sizes": "(min-width: 43.75rem) 24vw, 1px", "widths": [360, 560, 800], "data-astro-cid-zda6s4wl": true })} ${renderComponent($$result2, "Pic", $$Pic, { "class": "d", "src": frame, "alt": "\u0411\u0443\u0434\u0438\u043D\u043E\u043A \u043D\u0430 \u0435\u0442\u0430\u043F\u0456 \u0444\u0430\u0441\u0430\u0434\u043D\u0438\u0445 \u0440\u043E\u0431\u0456\u0442", "sizes": "(min-width: 43.75rem) 24vw, 95vw", "widths": [360, 560, 800], "data-astro-cid-zda6s4wl": true })} </div> <figcaption data-astro-cid-zda6s4wl>${PHOTO_DATE}</figcaption> </figure> <div class="foot" data-astro-cid-zda6s4wl> <a class="btn"${addAttribute(ask.progress, "href")} target="_blank" rel="noopener" data-astro-cid-zda6s4wl>Запитати про хід будівництва</a> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-zda6s4wl": true }, { "default": ($$result3) => renderTemplate`Усі звіти` })} </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Progress.astro", void 0);

const overview = new Proxy({"src":"/C:/Program%20Files/Git/veon-demo-ozon-ltd/_astro/overview.BRaqizjx.jpg","width":1920,"height":1281,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/overview.jpg";
							}
							if (target[name] !== undefined && globalThis.astroAsset) globalThis.astroAsset?.referencedImages.add("C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/assets/build/overview.jpg");
							return target[name];
						}
					});

const $$Company = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "kompaniia", "class": "company", "labelledby": "company-title", "data-astro-cid-ll3iwdij": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container grid" data-astro-cid-ll3iwdij> <h2 id="company-title" data-astro-cid-ll3iwdij>Після будівництва містечко обслуговує власна компанія</h2> <p class="founders" data-astro-cid-ll3iwdij><span class="small" data-astro-cid-ll3iwdij>Засновники OZON Development:</span> <span class="who" data-astro-cid-ll3iwdij>Олег Шеремета і&nbsp;Любомир&nbsp;Кітраль.</span></p> <div class="copy" data-astro-cid-ll3iwdij> <p class="services lead" data-astro-cid-ll3iwdij>Також виконуємо індивідуальне проєктування, ремонт під&nbsp;ключ, ландшафтний дизайн та&nbsp;архітектурно-девелоперський супровід.</p> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-ll3iwdij": true }, { "default": ($$result3) => renderTemplate`Про компанію` })} </div> <figure data-astro-cid-ll3iwdij> ${renderComponent($$result2, "Pic", $$Pic, { "src": overview, "alt": "\u0411\u0443\u0434\u0438\u043D\u043A\u0438 \u043C\u0456\u0441\u0442\u0435\u0447\u043A\u0430 OZON Village \u0441\u0435\u0440\u0435\u0434 \u043C\u043E\u043B\u043E\u0434\u0438\u0445 \u0441\u043E\u0441\u0435\u043D", "sizes": "(min-width: 90rem) 794px, (min-width: 43.75rem) 56vw, 95vw", "data-astro-cid-ll3iwdij": true })} <figcaption data-astro-cid-ll3iwdij>${PHOTO_DATE}</figcaption> </figure> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Company.astro", void 0);

const $$Contacts = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Section", $$Section, { "id": "kontakty", "rec": "R-001,R-006", "class": "contacts", "labelledby": "contacts-title", "data-astro-cid-7qny6o5v": true }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="container" data-astro-cid-7qny6o5v> <h2 id="contacts-title" data-astro-cid-7qny6o5v>Запитайте про свій будинок</h2> <a class="phone"${addAttribute(contacts.phone.href, "href")} data-astro-cid-7qny6o5v>${contacts.phone.text}</a> <ul class="channels" role="list" data-astro-cid-7qny6o5v> <li data-astro-cid-7qny6o5v><a class="btn btn--dark"${addAttribute(ask.general, "href")} target="_blank" rel="noopener" data-astro-cid-7qny6o5v>WhatsApp</a></li> <li data-astro-cid-7qny6o5v><a class="btn btn--dark"${addAttribute(contacts.telegram, "href")} target="_blank" rel="noopener" data-astro-cid-7qny6o5v>Telegram</a></li> <li data-astro-cid-7qny6o5v><a class="btn btn--dark"${addAttribute(contacts.messenger, "href")} target="_blank" rel="noopener" data-astro-cid-7qny6o5v>Messenger</a></li> <li class="mail" data-astro-cid-7qny6o5v><a class="link"${addAttribute(contacts.mail.href, "href")} data-astro-cid-7qny6o5v>${contacts.mail.text}</a></li> </ul> <div class="facts" data-astro-cid-7qny6o5v> <div data-astro-cid-7qny6o5v> <p data-astro-cid-7qny6o5v>Пн–Пт 10:00–18:00. Субота й&nbsp;неділя за&nbsp;попереднім записом.</p> <p class="second" data-astro-cid-7qny6o5v><a class="link"${addAttribute(contacts.phone2.href, "href")} data-astro-cid-7qny6o5v>${contacts.phone2.text}</a></p> ${renderComponent($$result2, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-7qny6o5v": true }, { "default": ($$result3) => renderTemplate`Запис на перегляд` })} </div> <address data-astro-cid-7qny6o5v> <p data-astro-cid-7qny6o5v><strong data-astro-cid-7qny6o5v>Відділ продажу:</strong><br data-astro-cid-7qny6o5v>м.&nbsp;Івано-Франківськ, вул.&nbsp;Гетьмана&nbsp;Мазепи,&nbsp;72</p> <p data-astro-cid-7qny6o5v><strong data-astro-cid-7qny6o5v>Містечко:</strong><br data-astro-cid-7qny6o5v>с.&nbsp;Черніїв, вул.&nbsp;Озонова</p> </address> <p class="coop" data-astro-cid-7qny6o5v><strong data-astro-cid-7qny6o5v>З питань співпраці:</strong><br data-astro-cid-7qny6o5v><a${addAttribute(contacts.coopPhone.href, "href")} data-astro-cid-7qny6o5v>${contacts.coopPhone.text}</a>, <a${addAttribute(contacts.coopMail.href, "href")} data-astro-cid-7qny6o5v>${contacts.coopMail.text}</a></p> </div> </div> ` })} `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Contacts.astro", void 0);

const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const later = ["\u041F\u043E\u0441\u043B\u0443\u0433\u0438", "\u041D\u043E\u0432\u0438\u043D\u0438 \u0442\u0430 \u0430\u043A\u0446\u0456\u0457", "\u041F\u043E\u043B\u0456\u0442\u0438\u043A\u0430 \u043A\u043E\u043D\u0444\u0456\u0434\u0435\u043D\u0446\u0456\u0439\u043D\u043E\u0441\u0442\u0456"];
  return renderTemplate`${maybeRenderHead()}<footer class="footer" data-astro-cid-sz7xmlte> <div class="container inner" data-astro-cid-sz7xmlte> <div class="who" data-astro-cid-sz7xmlte> <a class="plate" href="#top" aria-label="OZON Village, на початок сторінки" data-astro-cid-sz7xmlte><img${addAttribute(logo, "src")} width="60" height="60" alt="" data-astro-cid-sz7xmlte></a> <div class="org" data-astro-cid-sz7xmlte> <p data-astro-cid-sz7xmlte>ТОВ&nbsp;«ОЗОН&nbsp;ВІЛЕДЖ»</p> <a${addAttribute(contacts.phone.href, "href")} data-astro-cid-sz7xmlte>${contacts.phone.text}</a> <a${addAttribute(contacts.mail.href, "href")} data-astro-cid-sz7xmlte>${contacts.mail.text}</a> </div> </div> <div class="links" data-astro-cid-sz7xmlte> <nav aria-label="Розділи сторінки" data-astro-cid-sz7xmlte><ul data-astro-cid-sz7xmlte>${nav.map((n) => renderTemplate`<li data-astro-cid-sz7xmlte><a${addAttribute(n.href, "href")} data-astro-cid-sz7xmlte>${n.text}</a></li>`)}</ul></nav> <ul data-astro-cid-sz7xmlte>${later.map((t) => renderTemplate`<li data-astro-cid-sz7xmlte>${renderComponent($$result, "FutureLink", $$FutureLink, { "note": SOON, "data-astro-cid-sz7xmlte": true }, { "default": ($$result2) => renderTemplate`${t}` })}</li>`)}</ul> <ul aria-label="Соцмережі" data-astro-cid-sz7xmlte>${socials.map((s) => renderTemplate`<li data-astro-cid-sz7xmlte><a${addAttribute(s.href, "href")} target="_blank" rel="noopener" data-astro-cid-sz7xmlte>${s.text}</a></li>`)}</ul> </div> </div> </footer> `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/Footer.astro", void 0);

const $$BottomBar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="bottom-bar" data-bar> <a class="btn btn--line"${addAttribute(contacts.phone.href, "href")}>Подзвонити</a> <a class="btn"${addAttribute(ask.general, "href")} target="_blank" rel="noopener">Написати</a> </div> `;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/components/BottomBar.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  const title = "\u041A\u043E\u0442\u0435\u0434\u0436\u043D\u0435 \u043C\u0456\u0441\u0442\u0435\u0447\u043A\u043E OZON Village \u0431\u0456\u043B\u044F \u0406\u0432\u0430\u043D\u043E-\u0424\u0440\u0430\u043D\u043A\u0456\u0432\u0441\u044C\u043A\u0430";
  const description = "17 \u043F\u0440\u043E\u0454\u043A\u0442\u0456\u0432 \u0431\u0443\u0434\u0438\u043D\u043A\u0456\u0432 \u0432\u0456\u0434 149 \u0434\u043E 406 \u043C\xB2 \u0456\u0437 \u0432\u043B\u0430\u0441\u043D\u043E\u044E \u0434\u0456\u043B\u044F\u043D\u043A\u043E\u044E \u0432 \u0427\u0435\u0440\u043D\u0456\u0454\u0432\u0456. 15 \u0445\u0432\u0438\u043B\u0438\u043D \u0434\u043E \u0446\u0435\u043D\u0442\u0440\u0443 \u0406\u0432\u0430\u043D\u043E-\u0424\u0440\u0430\u043D\u043A\u0456\u0432\u0441\u044C\u043A\u0430, \u043E\u0445\u043E\u0440\u043E\u043D\u0430 24/7, \u0440\u043E\u0437\u0442\u0435\u0440\u043C\u0456\u043D\u0443\u0432\u0430\u043D\u043D\u044F 12 \u043C\u0456\u0441\u044F\u0446\u0456\u0432.";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: "OZON Village", inLanguage: "uk", description },
      {
        "@type": "RealEstateAgent",
        name: "OZON Development",
        legalName: "\u0422\u041E\u0412 \xAB\u041E\u0417\u041E\u041D \u0412\u0406\u041B\u0415\u0414\u0416\xBB",
        telephone: "+380687020707",
        email: contacts.mail.text,
        address: { "@type": "PostalAddress", streetAddress: "\u0432\u0443\u043B. \u0413\u0435\u0442\u044C\u043C\u0430\u043D\u0430 \u041C\u0430\u0437\u0435\u043F\u0438, 72", addressLocality: "\u0406\u0432\u0430\u043D\u043E-\u0424\u0440\u0430\u043D\u043A\u0456\u0432\u0441\u044C\u043A", addressCountry: "UA" },
        openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "18:00" },
        sameAs: socials.map((s) => s.href)
      }
    ]
  };
  return renderTemplate`${renderComponent($$result, "Base", $$Base, { "lang": "uk", "title": title, "description": description }, { "default": ($$result2) => renderTemplate`   ${renderComponent($$result2, "Hero", $$Hero, {})} ${renderComponent($$result2, "Houses", $$Houses, {})} ${renderComponent($$result2, "Terms", $$Terms, {})} ${renderComponent($$result2, "Town", $$Town, {})} ${renderComponent($$result2, "Road", $$Road, {})} ${renderComponent($$result2, "Progress", $$Progress, {})} ${renderComponent($$result2, "Company", $$Company, {})} ${renderComponent($$result2, "Contacts", $$Contacts, {})}   `, "footer": ($$result2) => renderTemplate`${renderComponent($$result2, "Footer", $$Footer, { "slot": "footer" })}${renderComponent($$result2, "BottomBar", $$BottomBar, { "slot": "footer" })}`, "head": ($$result2) => renderTemplate(_a || (_a = __template(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify(schema))), "header": ($$result2) => renderTemplate`${renderComponent($$result2, "Header", $$Header, { "slot": "header" })}` })} ${renderScript($$result, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/pages/index.astro", void 0);

const $$file = "C:/Users/m515/Desktop/Veon/Ozon-ltd_com/site/src/pages/index.astro";
const $$url = "/C:/Program Files/Git/veon-demo-ozon-ltd";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page as a, baseService as b, parseQuality as p };

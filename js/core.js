/* Shared helpers: languages, building elements, dates in the salon's time zone. */
window.App = (() => {
  const site = window.SITE;
  const STORAGE_KEY = "site-language";
  const WEEK = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

  let language = site.defaultLanguage;

  /* ---------- Languages ---------- */

  const isSupported = (code) => site.languages.includes(code);

  // Storage can be blocked (private mode, strict settings); the site must still work.
  function readSavedLanguage() {
    try { return localStorage.getItem(STORAGE_KEY); } catch { return null; }
  }

  function saveLanguage(code) {
    try { localStorage.setItem(STORAGE_KEY, code); } catch { /* not saved, nothing else to do */ }
  }

  // Order: ?lang=ru in the link, then the visitor's last choice, then the default.
  function detectLanguage() {
    const fromLink = new URLSearchParams(location.search).get("lang");
    return [fromLink, readSavedLanguage()].find(isSupported) || site.defaultLanguage;
  }

  function setLanguage(code) {
    language = isSupported(code) ? code : site.defaultLanguage;
    document.documentElement.lang = language;
  }

  // Picks the current language from { az, ru, en }, falling back to the default, then to any other.
  function pick(entry) {
    if (entry == null) return "";
    if (typeof entry === "string") return entry;
    return entry[language] || entry[site.defaultLanguage] || Object.values(entry).find(Boolean) || "";
  }

  // pick() plus {placeholders}: fill({ en: "from {price}" }, { price: "80 AZN" })
  function fill(entry, values = {}) {
    const all = { name: site.business.name, ...values };
    return pick(entry).replace(/\{(\w+)\}/g, (match, key) => all[key] ?? match);
  }

  // t("nav.about") reads SITE.text.nav.about
  function t(path, values) {
    const entry = path.split(".").reduce((node, key) => node?.[key], site.text);
    if (entry === undefined) console.warn(`Missing text in config.js: ${path}`);
    return fill(entry, values);
  }

  /* ---------- Elements ---------- */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // el("p", { class: "note" }, "Hello"). Text is always inserted as text, never as HTML.
  function el(tag, attributes = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
      if (value == null || value === false) continue;
      node.setAttribute(key, value === true ? "" : value);
    }
    node.append(...children.flat().filter((child) => child != null && child !== ""));
    return node;
  }

  // Builds a responsive <img> from an image entry in config.js.
  function picture(image, sizes, { eager = false } = {}) {
    const files = Object.entries(image.files).sort((a, b) => a[0] - b[0]);
    // "loading" must come first: the browser starts downloading as soon as srcset is set.
    return el("img", {
      loading: eager ? "eager" : "lazy",
      sizes,
      srcset: files.map(([width, file]) => `${file} ${width}w`).join(", "),
      alt: pick(image.alt),
      width: image.ratio[0],
      height: image.ratio[1],
      fetchpriority: eager ? "high" : null,
      decoding: eager ? "sync" : "async",
      style: `object-position:${image.position || "50% 50%"}`,
      src: files[0][1]
    });
  }

  /* ---------- Dates and opening hours ---------- */

  // Current date and time in the salon's city, wherever the visitor is.
  function salonNow() {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: site.timeZone, hourCycle: "h23",
        year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
      }).formatToParts(new Date()).map((part) => [part.type, part.value])
    );
    return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
  }

  // "2026-12-24" -> "thursday"
  function weekday(isoDate) {
    const index = new Date(`${isoDate}T12:00:00Z`).getUTCDay();
    return WEEK[(index + 6) % 7];
  }

  const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  const toTime = (minutes) =>
    `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

  return {
    site, WEEK, $, $$, el, picture, pick, fill, t,
    detectLanguage, setLanguage, saveLanguage,
    get language() { return language; },
    salonNow, weekday, toMinutes, toTime
  };
})();

/* Turns config.js into page content. Runs at start and again after every language change. */
App.render = (() => {
  const { site, WEEK, $, $$, el, picture, pick, fill, t } = App;
  const SECTIONS = ["services", "approach", "contact"];

  let activeCategory = site.services[0].id;

  /* ---------- Formatting ---------- */

  function price(item) {
    const amount = `${item.price}\u00A0${site.currency}`;
    return item.from ? t("services.priceFrom", { price: amount }) : amount;
  }

  const isPlaceholder = (value) => /x/i.test(value);

  function phoneNode() {
    const { phone } = site.contact;
    return isPlaceholder(phone)
      ? el("span", {}, phone)
      : el("a", { href: `tel:${phone.replace(/[^\d+]/g, "")}` }, phone);
  }

  /* ---------- Static texts and attributes ---------- */

  function texts() {
    $$("[data-t]").forEach((node) => { node.textContent = t(node.dataset.t); });
    $$("[data-t-label]").forEach((node) => node.setAttribute("aria-label", t(node.dataset.tLabel)));
    $$("[data-t-placeholder]").forEach((node) => { node.placeholder = t(node.dataset.tPlaceholder); });

    const tagline = fill(site.business.tagline);
    document.title = `${site.business.name} | ${tagline}`;
    $('meta[name="description"]').content = fill(site.business.description);
    $("[data-wordmark-text]").textContent = site.business.wordmark;
    $("[data-copyright]").textContent =
      `© ${App.salonNow().date.slice(0, 4)} ${site.business.name}. ${t("footer.rights")}`;
  }

  function wordmark() {
    const { logo, wordmark: short } = site.business;
    $("[data-wordmark]").replaceChildren(logo ? el("img", { src: logo, alt: "" }) : short);
  }

  function navigation() {
    $$("[data-nav]").forEach((nav) => nav.replaceChildren(
      ...SECTIONS.map((id) => el("a", { href: `#${id}` }, t(`nav.${id}`)))
    ));
  }

  function languages() {
    $("[data-languages]").replaceChildren(...site.languages.map((code) =>
      el("button", {
        type: "button",
        lang: code,
        "data-language": code,
        "aria-pressed": String(code === App.language),
        "aria-label": site.text.languageNames[code]
      }, code.toUpperCase())
    ));
  }

  function images() {
    const sizes = { hero: "(min-width: 1100px) 1400px, 130vw" };
    $$("[data-image]").forEach((slot) => {
      const key = slot.dataset.image;
      const current = $("img", slot);
      // On a language change only the description differs; reloading the photo would flicker.
      if (current) current.alt = pick(site.images[key].alt);
      else slot.append(picture(site.images[key], sizes[key], { eager: key === "hero" }));
    });
  }

  /* ---------- Services ---------- */

  function serviceRow(item) {
    const name = pick(item.name);
    return el("li", { class: "service" },
      el("h4", { class: "service__name" }, name),
      el("p", { class: "service__price" }, price(item)),
      el("p", { class: "service__text" }, pick(item.text)),
      el("p", { class: "service__meta" },
        el("span", {}, pick(item.time)),
        el("a", {
          class: "service__choose", href: "#booking", "data-choose": item.id,
          "aria-label": `${t("services.choose")}: ${name}`
        }, t("services.choose"))
      )
    );
  }

  function services() {
    $("[data-service-tabs]").replaceChildren(...site.services.map((category) =>
      el("button", {
        type: "button", role: "tab", id: `tab-${category.id}`,
        "data-category": category.id, "aria-controls": `panel-${category.id}`
      }, pick(category.name))
    ));
    $("[data-service-panels]").replaceChildren(...site.services.map((category) =>
      el("div", {
        class: "panel", role: "tabpanel", id: `panel-${category.id}`,
        "aria-labelledby": `tab-${category.id}`
      },
        el("div", { class: "panel__media" },
          picture(category.image, "(min-width: 900px) 30vw, 92vw")),
        el("div", { class: "panel__list" },
          el("h3", { class: "visually-hidden" }, pick(category.name)),
          el("ul", {}, category.items.map(serviceRow)))
      )
    ));
    showCategory(activeCategory);
  }

  function showCategory(id, { focus = false } = {}) {
    activeCategory = id;
    $$("[data-category]").forEach((tab) => {
      const selected = tab.dataset.category === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && focus) tab.focus();
      $(`#panel-${tab.dataset.category}`).hidden = !selected;
    });
  }

  /* ---------- Approach and gallery ---------- */

  function approach() {
    $("[data-approach-steps]").replaceChildren(...site.text.approach.steps.map((step) =>
      el("li", {},
        el("p", { class: "approach__when" }, pick(step.when)),
        el("div", {},
          el("h3", {}, pick(step.title)),
          el("p", {}, pick(step.text))))
    ));
  }

  function gallery() {
    $("[data-gallery]").replaceChildren(...site.gallery.map((image, index) =>
      el("li", {},
        el("button", {
          type: "button", "data-photo": index,
          "aria-label": t("gallery.open", { alt: pick(image.alt) })
        }, picture(image, "(min-width: 900px) 42vw, 92vw")))
    ));
  }

  /* ---------- Hours and contacts ---------- */

  function hours() {
    const now = App.salonNow();
    const today = App.weekday(now.date);
    const range = (day) => (site.hours[day]
      ? `${site.hours[day].open} – ${site.hours[day].close}`
      : t("visit.dayOff"));

    $("[data-hours]").replaceChildren(...WEEK.map((day) =>
      el("tr", { class: day === today ? "is-today" : null },
        el("th", { scope: "row" }, t(`days.${day}`),
          day === today ? el("span", { class: "hours__today" }, t("visit.today")) : null),
        el("td", {}, range(day)))
    ));

    $("[data-footer-hours]").replaceChildren(...groupedDays().flatMap(({ from, to }) => [
      el("dt", {}, from === to ? t(`days.${from}`) : `${t(`days.${from}`)} – ${t(`days.${to}`)}`),
      el("dd", {}, range(from))
    ]));

    const slot = site.hours[today];
    const isOpen = slot && now.time >= slot.open && now.time < slot.close;
    const status = $("[data-open-status]");
    status.classList.toggle("status--open", Boolean(isOpen));
    if (isOpen) status.textContent = t("visit.openNow", { time: slot.close });
    else if (slot && now.time < slot.open) status.textContent = t("visit.opensToday", { time: slot.open });
    else status.textContent = t("visit.closedNow");
  }

  // Joins neighbouring days with the same hours, so the footer stays short.
  function groupedDays() {
    const groups = [];
    for (const day of WEEK) {
      const key = JSON.stringify(site.hours[day]);
      const last = groups.at(-1);
      if (last?.key === key) last.to = day;
      else groups.push({ key, from: day, to: day });
    }
    return groups;
  }

  function whatsappLink() {
    return el("a", { "data-whatsapp": true }, t("visit.write"));
  }

  function contacts() {
    const { address, addressNote, mapUrl, email } = site.contact;
    $$("[data-address]").forEach((node) => { node.textContent = pick(address); });

    const note = $("[data-address-note]");
    note.textContent = pick(addressNote);
    note.hidden = !note.textContent;

    const map = $("[data-map]");
    map.hidden = !mapUrl;
    if (mapUrl) map.href = mapUrl;

    const row = (label, value) => el("div", {}, el("dt", {}, label), el("dd", {}, value));
    $("[data-contacts]").replaceChildren(
      row(t("visit.phone"), phoneNode()),
      row("WhatsApp", whatsappLink()),
      ...(email ? [row(t("visit.email"), el("a", { href: `mailto:${email}` }, email))] : [])
    );

    $("[data-footer-contact]").replaceChildren(
      el("p", {}, pick(address)),
      el("p", {}, phoneNode()),
      el("p", {}, whatsappLink()),
      email ? el("p", {}, el("a", { href: `mailto:${email}` }, email)) : ""
    );
  }

  function social() {
    const links = site.contact.social.filter((item) => item.url || site.demoMode);
    $("[data-social]").replaceChildren(...links.map((item) => el("p", {}, item.url
      ? el("a", { href: item.url, target: "_blank", rel: "noopener" }, item.label)
      : el("button", { type: "button", "data-demo-social": item.label }, item.label))));
    $("[data-footer-social-block]").hidden = !links.length;
  }

  function all() {
    texts();
    wordmark();
    navigation();
    languages();
    images();
    services();
    approach();
    gallery();
    hours();
    contacts();
    social();
    $$("[data-demo-only]").forEach((node) => { node.hidden = !site.demoMode; });
    App.whatsapp.updateLinks();
  }

  return { all, hours, showCategory, price };
})();

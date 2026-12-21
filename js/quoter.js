/* The car at the top: choosing a service lights the parts it covers and shows the price.
   The shapes below are drawn over images.hero in a 1000 x 440 grid. With a different
   photo they must be redrawn, or removed by leaving ZONES empty: const ZONES = {}; */
App.quoter = (() => {
  const { site, $, $$, el, pick, t } = App;
  const SVG = "http://www.w3.org/2000/svg";

  const FRONT_GLASS = "M449 101 C485 102 522 107 550 117 L592 140 L588 163 L455 154 Z";
  const REAR_GLASS = "M319 117 C350 105 390 100 431 100 L432 152 L316 147 Z M264 146 L313 119 L312 147 Z";
  const FRONT_ARCH = "M856 312 C862 262 836 224 794 224 C752 224 734 262 736 312";
  const BODY = "M48 226 L82 163 L172 139 C230 112 300 98 378 95 C470 92 540 102 594 130 L645 160 " +
    "C720 170 800 184 862 207 C895 215 916 232 930 256 C926 282 908 300 890 312 L856 312 " +
    "C862 262 836 224 794 224 C752 224 734 262 736 312 L298 318 " +
    "C304 258 276 216 236 216 C196 216 174 252 176 300 L64 280 L50 262 Z";
  const ZONES = {
    ppf: `M648 162 C720 170 800 184 862 207 C895 215 916 232 930 256 C926 282 908 300 890 312 L856 312 ${FRONT_ARCH.replace("M856 312", "")} L672 314 L664 178 Z`,
    ceramic: `${BODY} ${FRONT_GLASS} ${REAR_GLASS}`,
    polish: `${BODY} ${FRONT_GLASS} ${REAR_GLASS}`,
    tint: REAR_GLASS,
    interior: `${FRONT_GLASS} ${REAR_GLASS}`
  };

  let active = site.services[0].id;

  function svg(tag, attributes, ...children) {
    const node = document.createElementNS(SVG, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    node.append(...children);
    return node;
  }

  function drawZones() {
    $("[data-car]").append(svg("svg", { viewBox: "0 0 1000 440", "aria-hidden": "true", class: "car" },
      ...Object.entries(ZONES).map(([id, d]) =>
        svg("path", { d, "fill-rule": "evenodd", "data-zone": id }))
    ));
  }

  const cheapest = (category) =>
    category.items.reduce((low, item) => (item.price < low.price ? item : low));

  function select(id) {
    active = id;
    const category = site.services.find((entry) => entry.id === id);
    $$("[data-choice]").forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.choice === id)));
    $$("[data-zone]").forEach((zone) => zone.classList.toggle("is-on", zone.dataset.zone === id));
    $("[data-quote-price]").textContent = App.render.price(cheapest(category));
  }

  function render() {
    $("[data-choices]").replaceChildren(...site.services.map((category) =>
      el("button", { type: "button", "data-choice": category.id }, pick(category.name))));
    select(active);
  }

  function init(notify) {
    drawZones();
    select(active);
    $("[data-choices]").addEventListener("click", (event) => {
      const id = event.target.closest("[data-choice]")?.dataset.choice;
      if (id) select(id);
    });
    $("[data-quote-link]").addEventListener("click", () => {
      const category = site.services.find((entry) => entry.id === active);
      App.booking.chooseService(cheapest(category).id);
      App.render.showCategory(active);
      notify(t("services.chosen", { service: pick(category.name) }));
    });
  }

  return { init, render };
})();

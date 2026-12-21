/* Starts the page and handles navigation, language buttons, tabs, the photo viewer and notices. */
(() => {
  const { site, $, $$, pick, t } = App;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Notices ---------- */

  const toast = $("#toast");
  let toastTimer;

  function notify(text) {
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  /* ---------- Mobile menu ---------- */

  const menu = $("#menu");
  const menuButton = $("#menu-button");
  const behindMenu = [$("#main"), $("#footer"), $("#float")];

  const labelMenuButton = () =>
    menuButton.setAttribute("aria-label", t(menu.hidden ? "nav.open" : "nav.close"));

  function toggleMenu(open) {
    menu.hidden = !open;
    menuButton.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
    behindMenu.forEach((node) => { node.inert = open; });
    labelMenuButton();
  }

  function initMenu() {
    menuButton.addEventListener("click", () => toggleMenu(menu.hidden));
    menu.addEventListener("click", (event) => { if (event.target.closest("a")) toggleMenu(false); });
    $(".wordmark").addEventListener("click", () => toggleMenu(false));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        toggleMenu(false);
        menuButton.focus();
      }
    });
    matchMedia("(min-width: 1000px)").addEventListener("change", (event) => {
      if (event.matches) toggleMenu(false);
    });
  }

  /* ---------- Language ---------- */

  function renderPage() {
    App.render.all();
    App.quoter.render();
    App.booking.translate();
    labelMenuButton();
  }

  function initLanguages() {
    $("[data-languages]").addEventListener("click", (event) => {
      const code = event.target.closest("[data-language]")?.dataset.language;
      if (!code || code === App.language) return;

      App.setLanguage(code);
      App.saveLanguage(code);
      renderPage();
      $(`[data-language="${code}"]`).focus({ preventScroll: true });
      notify(t("languageChanged"));

      if (!reducedMotion.matches) {
        $("#main").animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 350, easing: "ease-out" });
      }
    });
  }

  /* ---------- Services ---------- */

  function initServices() {
    const tabs = $("[data-service-tabs]");
    const ids = site.services.map((category) => category.id);

    tabs.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-category]");
      if (tab) App.render.showCategory(tab.dataset.category);
    });

    tabs.addEventListener("keydown", (event) => {
      const index = ids.indexOf(event.target.dataset.category);
      const target = {
        ArrowDown: index + 1, ArrowRight: index + 1,
        ArrowUp: index - 1, ArrowLeft: index - 1,
        Home: 0, End: ids.length - 1
      }[event.key];
      if (index < 0 || target === undefined) return;
      event.preventDefault();
      App.render.showCategory(ids[(target + ids.length) % ids.length], { focus: true });
    });

    // "Get a price" beside a service selects it in the form; the link itself scrolls there.
    $("[data-service-panels]").addEventListener("click", (event) => {
      const link = event.target.closest("[data-choose]");
      if (link) notify(t("services.chosen", { service: App.booking.chooseService(link.dataset.choose) }));
    });
  }

  /* ---------- Photo viewer ---------- */

  function initGallery() {
    const lightbox = $("#lightbox");
    let current = 0;

    function show(index) {
      current = (index + site.gallery.length) % site.gallery.length;
      const image = site.gallery[current];
      $("#lightbox-stage").replaceChildren(App.picture(image, "92vw", { eager: true }));
      $("#lightbox-caption").textContent = `${current + 1} / ${site.gallery.length}`;
    }

    $("[data-gallery]").addEventListener("click", (event) => {
      const button = event.target.closest("[data-photo]");
      if (!button) return;
      show(Number(button.dataset.photo));
      lightbox.showModal();
    });
    $("#lightbox-prev").addEventListener("click", () => show(current - 1));
    $("#lightbox-next").addEventListener("click", () => show(current + 1));
    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
  }

  // Dialogs close with their button, with Esc, or with a click outside the content.
  function initDialogs() {
    $$("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
      const outside = event.target === dialog || event.target.id === "lightbox-stage";
      if (outside || event.target.closest("[data-close]")) dialog.close();
    }));
  }

  /* ---------- Scrolling ---------- */

  function initScrolling() {
    const header = $("#header");
    const float = $("#float");

    new IntersectionObserver(([entry]) => {
      header.classList.toggle("header--solid", !entry.isIntersecting);
    }, { rootMargin: "-90px 0px 0px 0px" }).observe($("#top"));

    // Hidden where it would cover hours or form fields; WhatsApp is already offered there.
    const covered = new Set();
    const hideFloat = new IntersectionObserver((entries) => {
      entries.forEach((entry) => covered[entry.isIntersecting ? "add" : "delete"](entry.target));
      float.classList.toggle("is-hidden", covered.size > 0);
    });
    [$("#top"), $("#contact"), $("#booking"), $("#footer")].forEach((node) => hideFloat.observe(node));
  }

  function initDemoLinks() {
    document.addEventListener("click", (event) => {
      const label = event.target.closest("[data-demo-social]")?.dataset.demoSocial;
      if (label) notify(t("demo.social", { label }));
    });
  }

  /* ---------- Start ---------- */

  Object.entries(site.theme).forEach(([token, colour]) =>
    document.documentElement.style.setProperty(`--${token}`, colour));

  App.setLanguage(App.detectLanguage());
  renderPage();
  App.booking.init();
  App.quoter.init(notify);
  App.whatsapp.bindLinks();
  initMenu();
  initLanguages();
  initServices();
  initGallery();
  initDialogs();
  initScrolling();
  initDemoLinks();
  setInterval(App.render.hours, 60000);

  // Content is built by script, so a link such as …/#booking has to be followed once more.
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();

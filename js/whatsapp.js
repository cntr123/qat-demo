/* WhatsApp links. The number lives only in config.js > contact > whatsapp. */
App.whatsapp = (() => {
  const { site, $, t } = App;
  const number = site.contact.whatsapp;

  // A real number is 8 to 15 digits. "994XXXXXXXXX" is not, so the demo preview is shown.
  const isReady = /^\d{8,15}$/.test(number);

  const link = (message, to = number) => `https://wa.me/${to}?text=${encodeURIComponent(message)}`;

  /* ---------- Phone numbers ---------- */

  // Accepts 050 123 45 67, 50 123 45 67, +994 50 123 45 67 and foreign numbers with "+" or "00".
  // Returns "+994501234567" style, or null when the number cannot be complete.
  function normalisePhone(input) {
    const raw = input.trim();
    if (!/^[+\d\s().-]+$/.test(raw)) return null;
    const digits = raw.replace(/\D/g, "");

    const local =
      /^994\d{9}$/.test(digits) ? digits.slice(3) :
      /^00994\d{9}$/.test(digits) ? digits.slice(5) :
      !raw.startsWith("+") && /^0\d{9}$/.test(digits) ? digits.slice(1) :
      !raw.startsWith("+") && /^[1-9]\d{8}$/.test(digits) ? digits : null;
    if (local) return /^[1-9]/.test(local) ? `+994${local}` : null;

    const foreign = raw.startsWith("+") ? digits : digits.startsWith("00") ? digits.slice(2) : "";
    return /^[1-9]\d{7,14}$/.test(foreign) && !foreign.startsWith("994") ? `+${foreign}` : null;
  }

  // Demo only: opens the prepared message to a number typed by hand. The number is not saved.
  function initDemoTest() {
    const form = $("#demo-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const field = form.elements.number;
      const to = normalisePhone(field.value);
      $("#e-number").textContent = to ? "" : t("errors.number");
      field.setAttribute("aria-invalid", String(!to));
      if (!to) return field.focus();
      window.open(link($("#demo-message").textContent, to.slice(1)), "_blank", "noopener");
    });
  }

  function showDemo(message) {
    $("#demo-message").textContent = message;
    $("#demo").showModal();
  }

  // Opens the chat in a new tab. Returns the link, or null in demo state.
  function open(message) {
    if (!isReady) {
      showDemo(message);
      return null;
    }
    const url = link(message);
    window.open(url, "_blank", "noopener");
    return url;
  }

  // Every element marked data-whatsapp becomes a general "ask a question" link.
  function bindLinks() {
    initDemoTest();
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-whatsapp]");
      if (!trigger || isReady) return;
      event.preventDefault();
      showDemo(t("whatsapp.general"));
    });
  }

  function updateLinks() {
    App.$$("[data-whatsapp]").forEach((anchor) => {
      anchor.href = isReady ? link(t("whatsapp.general")) : "#booking";
      if (isReady) {
        anchor.target = "_blank";
        anchor.rel = "noopener";
      }
    });
  }

  return { isReady, open, bindLinks, updateLinks };
})();

/* Price request form: checks two fields, then prepares a WhatsApp message.
   Nothing is stored or sent by this site; the visitor sends the message themselves. */
App.booking = (() => {
  const { site, $, el, pick, t } = App;
  const RESUBMIT_DELAY = 4000;

  const form = $("#booking-form");
  const result = $("#form-result");
  const { car, service, message } = form.elements;
  const submit = $('button[type="submit"]', form);

  let shownErrors = {};  // field name -> function returning the text in the current language
  let lastLink = null;

  /* ---------- Validation ---------- */

  const checks = {
    car: () => (car.value.trim().length < 2 ? () => t("errors.car") : null),
    service: () => (service.value ? null : () => t("errors.service"))
  };

  function showError(field, error) {
    if (error) shownErrors[field] = error;
    else delete shownErrors[field];
    form.elements[field].setAttribute("aria-invalid", String(Boolean(error)));
    $(`#e-${field}`).textContent = error ? error() : "";
  }

  const validateField = (field) => {
    const error = checks[field]();
    showError(field, error);
    return !error;
  };

  function validateAll() {
    const invalid = Object.keys(checks).filter((field) => !validateField(field));
    if (invalid.length) form.elements[invalid[0]].focus();
    return !invalid.length;
  }

  /* ---------- Message and submit ---------- */

  const serviceById = (id) =>
    site.services.flatMap((category) => category.items).find((item) => item.id === id);

  function buildMessage() {
    const item = serviceById(service.value);
    const category = site.services.find((entry) => entry.items.includes(item));
    const line = (label, value) => (value ? `${t(`whatsapp.${label}`)}: ${value}` : null);
    return [
      t("whatsapp.greeting"),
      "",
      line("car", car.value.trim()),
      line("service", `${pick(category.name)}, ${pick(item.name)}`),
      line("listed", App.render.price(item)),
      line("note", message.value.trim())
    ].filter((part) => part !== null).join("\n");
  }

  function showResult(state) {
    result.dataset.state = state;
    if (state === "error") result.replaceChildren(el("p", {}, t("errors.summary")));
    else if (state === "ready") {
      result.replaceChildren(
        el("p", {}, t("booking.ready")),
        el("a", { href: lastLink, target: "_blank", rel: "noopener" }, t("booking.reopen"))
      );
    } else result.replaceChildren();
  }

  function onSubmit(event) {
    event.preventDefault();
    if (submit.disabled) return;
    if (!validateAll()) return showResult("error");

    // A short pause stops a double tap from opening WhatsApp twice.
    submit.disabled = true;
    setTimeout(() => { submit.disabled = false; }, RESUBMIT_DELAY);

    lastLink = App.whatsapp.open(buildMessage());
    showResult(lastLink ? "ready" : "");
  }

  /* ---------- Language changes and setup ---------- */

  // Rebuilds translated options while keeping everything the visitor has entered.
  function translate() {
    const chosen = service.value;
    service.replaceChildren(
      el("option", { value: "" }, t("booking.servicePh")),
      ...site.services.map((category) =>
        el("optgroup", { label: pick(category.name) }, category.items.map((item) =>
          el("option", { value: item.id }, `${pick(item.name)}, ${App.render.price(item)}`))))
    );
    service.value = chosen;
    Object.entries(shownErrors).forEach(([field, error]) => showError(field, error));
    if (result.dataset.state) showResult(result.dataset.state);
  }

  function chooseService(id) {
    service.value = id;
    showError("service", null);
    return pick(serviceById(id).name);
  }

  function init() {
    // After an error appears, it disappears as soon as the field is corrected.
    Object.keys(checks).forEach((field) => {
      form.elements[field].addEventListener("input", () => {
        if (!shownErrors[field]) return;
        validateField(field);
        if (!Object.keys(shownErrors).length) showResult("");
      });
    });
    form.addEventListener("submit", onSubmit);
  }

  return { init, translate, chooseService };
})();

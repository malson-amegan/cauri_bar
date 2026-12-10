document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#reservation-form");
  if (!form) return;

  const CAURI_WHATSAPP_NUMBER = "22871110742";

  const fields = {
    name: form.elements.name,
    phone: form.elements.phone,
    date: form.elements.date,
    time: form.elements.time,
    guests: form.elements.guests
  };

  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  fields.date.min = localDate;

  const setError = (field, message) => {
    field.classList.toggle("error", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));
    const error = field.closest(".form-field")?.querySelector(".field-error");
    if (error) error.textContent = message;
  };

  const validate = () => {
    let valid = true;
    if (fields.name.value.trim().length < 2) {
      setError(fields.name, "Veuillez saisir votre nom.");
      valid = false;
    } else setError(fields.name, "");

    const phone = fields.phone.value.replace(/\D/g, "");
    if (phone.length < 8) {
      setError(fields.phone, "Veuillez saisir un numéro valide.");
      valid = false;
    } else setError(fields.phone, "");

    if (!fields.date.value) {
      setError(fields.date, "Choisissez une date.");
      valid = false;
    } else setError(fields.date, "");

    if (!fields.time.value) {
      setError(fields.time, "Choisissez une heure.");
      valid = false;
    } else setError(fields.time, "");

    if (!fields.guests.value || Number(fields.guests.value) < 1) {
      setError(fields.guests, "Indiquez le nombre de personnes.");
      valid = false;
    } else setError(fields.guests, "");

    return valid;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validate()) {
      form.querySelector(".error")?.focus();
      return;
    }

    const message = [
      "Bonjour CAURI,",
      "",
      "Je souhaite faire une demande de réservation :",
      `• Nom : ${fields.name.value.trim()}`,
      `• Téléphone : ${fields.phone.value.trim()}`,
      `• Date : ${fields.date.value}`,
      `• Heure : ${fields.time.value}`,
      `• Nombre de personnes : ${fields.guests.value}`,
      `• Message : ${form.elements.message.value.trim() || "Aucun message complémentaire"}`,
      "",
      "Cette demande reste à confirmer. Merci."
    ].join("\n");

    const url = `https://wa.me/${CAURI_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
});

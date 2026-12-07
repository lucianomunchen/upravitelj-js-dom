function errorMessage(field) {
  const validity = field.validity;

  if (validity.valueMissing) return "Ovo polje je obavezno.";
  if (field.value.trim().length < field.minLength) {
    return `Upiši barem ${field.minLength} znaka.`;
  }
  if (validity.badInput) return "Upiši broj.";
  if (validity.rangeUnderflow) return `Najmanja cijena je ${field.min} €.`;
  if (validity.rangeOverflow) return `Najveća cijena je ${field.max} €.`;
  if (validity.stepMismatch) return "Cijena može imati najviše dvije decimale.";
  if (validity.customError) return field.validationMessage;

  return "";
}

export function checkField(field) {
  const message = errorMessage(field);
  const invalid = message !== "";
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute("aria-invalid", invalid);
  field.classList.toggle("border-slate-300", !invalid);
  field.classList.toggle("border-red-600", invalid);
  field.classList.toggle("bg-red-50", invalid);
  field.classList.toggle("ring-2", invalid);
  field.classList.toggle("ring-red-200", invalid);
  return message === "";
}

export function checkUniqueName(nameInput, products) {
  const name = nameInput.value.trim().toLowerCase();
  const exists = products.some((product) => product.name.toLowerCase() === name);
  nameInput.setCustomValidity(
    !name ? "Naziv ne smije biti prazan." : exists ? "Proizvod s tim nazivom već postoji." : "",
  );
}
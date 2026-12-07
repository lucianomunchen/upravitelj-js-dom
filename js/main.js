import { categories, products } from "./podaci.js";
import { checkField, checkUniqueName } from "./validacija.js";

const list = document.querySelector("#list");
const counter = document.querySelector("#counter");
const empty = document.querySelector("#empty");

const state = {
    query: "",
    category: "all",
    sort: "name",
};

const categoryLabels = new Map(categories.map(({ value, label }) => [value, label]));
const priceFormatter = new Intl.NumberFormat("hr-HR", {
  style: "currency",
  currency: "EUR",
});

function createItem(product) {
  const li = document.createElement("li");
  li.dataset.id = product.id;
  li.className = "flex items-center gap-2 rounded bg-white p-3 shadow";
  li.classList.toggle("opacity-60", product.purchased);
  li.classList.toggle("border-l-4", true);
  li.classList.toggle("border-emerald-600", product.purchased);
  li.classList.toggle("border-amber-500", !product.purchased);

  const text = document.createElement("span");
  text.className = "flex-1";
  text.classList.toggle("line-through", product.purchased);
  text.textContent = `${product.name} - ${categoryLabels.get(product.category)} - ${priceFormatter.format(product.price)}`;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.dataset.action = "toggle";
  toggle.className =
    "rounded bg-emerald-100 px-2 py-1 text-sm hover:bg-emerald-200";
  toggle.textContent = product.purchased ? "Vrati na popis" : "Označi kupljeno";

  const remove = document.createElement("button");
  remove.type = "button";
  remove.dataset.action = "delete";
  remove.className = "rounded bg-red-100 px-2 py-1 text-sm hover:bg-red-200";
  remove.textContent = "Ukloni";

  li.append(text, toggle, remove);
  return li;

}
function visibleProducts() {
  const query = state.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
      const matchesQuery = product.name.toLowerCase().includes(query);
      const matchesCategory = state.category === "all" || product.category === state.category;
      return matchesQuery && matchesCategory;
  });

  const comparisons = {
    name: (first, second) => first.name.localeCompare(second.name, "hr"),
    "price-asc": (first, second) => first.price - second.price,
    "price-desc": (first, second) => second.price - first.price,
  };

  return filtered.toSorted(comparisons[state.sort]);
}

function render() {
  const visible = visibleProducts();
  list.replaceChildren(...visible.map(createItem));
  counter.textContent = `Prikazano ${visible.length} od ${products.length}`;
  empty.hidden = visible.length > 0;
}

list.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const id = button.closest("li").dataset.id;

  if (button.dataset.action === "toggle") {
    const product = products.find((item) => item.id === id);
    product.purchased = !product.purchased;
  } else if (button.dataset.action === "delete") {
    products.splice(
      products.findIndex((item) => item.id === id),
      1,
    );
  }

  render();
});

document.querySelector("#hint-close").addEventListener(
  "click",
  () => {
    document.querySelector("#hint").remove();
  },
  { once: true },
);

// forma za dodavanje --- početak
const form = document.querySelector("#add-form");
const nameInput = form.elements.namedItem("name");
const message = document.querySelector("#message");

let submitAttempted = false;

form.addEventListener("submit", (event) => {
  event.preventDefault(); // jako bitna metoda
  submitAttempted = true;

  nameInput.value = nameInput.value.trim();
  checkUniqueName(nameInput, products);
  // iz forme filtriramo sve elemente koji se mogu validirati i koji su obavezni
  const fields = [...form.elements].filter((el) => el.willValidate && el.required);
  const results = fields.map(checkField);
  const firstInvalid = fields[results.indexOf(false)];
  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  if (data.name.trim() === "") return;

  products.push({
    id: crypto.randomUUID(),
    name: data.name,
    category: data.category,
    price: Number(data.price),
    purchased: form.elements.namedItem("purchased").checked,
  });

  render();

  message.textContent = `Dodano na popis: ${data.name}`;
  form.reset();
  submitAttempted = false;
  nameInput.focus();
});

form.addEventListener("input", (event) => {
  if (event.target === nameInput) checkUniqueName(nameInput, products);
  if (submitAttempted && event.target.required) checkField(event.target);
});

// forma za dodavanje --- kraj

const search = document.querySelector("#search");
search.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

search.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    search.value = "";
    state.query = "";
    render();
  }
});

const categoryInput = form.elements.namedItem("category");
const categoryFilter = document.querySelector("#category-filter");

for (const category of categories) {
  categoryInput.append(new Option(category.label, category.value));
  categoryFilter.append(new Option(category.label, category.value));
}

categoryFilter.addEventListener("change", (event) => {
  state.category = event.target.value;
  render();
});

document.querySelector("#sort").addEventListener("change", (event) => {
  state.sort = event.target.value;
  render();
});

render();

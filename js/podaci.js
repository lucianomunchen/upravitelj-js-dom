export const categories = [
  { value: "bakery", label: "Pekarski proizvodi" },
  { value: "dairy", label: "Mliječni proizvodi" },
  { value: "produce", label: "Voće i povrće" },
  { value: "pantry", label: "Osnovne namirnice" },
  { value: "beverages", label: "Pića" },
];

export const products = [
  {
    id: crypto.randomUUID(),
    name: "Kruh",
    category: "bakery",
    price: 1.49,
    purchased: true,
  },
  {
    id: crypto.randomUUID(),
    name: "Mlijeko",
    category: "dairy",
    price: 1.39,
    purchased: false,
  },
  {
    id: crypto.randomUUID(),
    name: "Jabuke",
    category: "produce",
    price: 2.19,
    purchased: false,
  },
  {
    id: crypto.randomUUID(),
    name: "Jaja",
    category: "dairy",
    price: 3.49,
    purchased: true,
  },
  {
    id: crypto.randomUUID(),
    name: "Riža",
    category: "pantry",
    price: 1.79,
    purchased: false,
  },
  {
    id: crypto.randomUUID(),
    name: "Kava",
    category: "beverages",
    price: 5.29,
    purchased: false,
  },
];
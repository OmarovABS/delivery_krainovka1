export type MenuCategoryId = "rolls" | "pizza" | "sets" | "drinks";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  popular?: boolean;
}

export const menuCategories: MenuCategory[] = [
  {
    id: "rolls",
    label: "Роллы",
    description: "Свежая рыба, рис и соусы, приготовленные после вашего заказа",
  },
  {
    id: "pizza",
    label: "Пицца",
    description: "Тонкое тесто, много начинки и расплавленный сыр",
  },
  {
    id: "sets",
    label: "Сеты",
    description: "Готовые сочетания для ужина на двоих или большой компании",
  },
  {
    id: "drinks",
    label: "Напитки",
    description: "Лимонады, морсы и чай к вашему заказу",
  },
];

export const menuItems: MenuItem[] = [
  {
    id: "philadelphia",
    category: "rolls",
    name: "Филадельфия",
    description: "Лосось, сливочный сыр, огурец и рис",
    price: 349,
    weight: "240 г",
    image: "/images/philadelphia.webp",
    popular: true,
  },
  {
    id: "california-salmon",
    category: "rolls",
    name: "Калифорния с лососем",
    description: "Лосось, авокадо, огурец, икра тобико и майонез",
    price: 329,
    weight: "230 г",
    image: "/images/california-salmon.webp",
  },
  {
    id: "baked-shrimp",
    category: "rolls",
    name: "Запечённый с креветкой",
    description: "Креветка, сливочный сыр, огурец и пряный соус",
    price: 339,
    weight: "250 г",
    image: "/images/baked-shrimp.webp",
    popular: true,
  },
  {
    id: "dragon",
    category: "rolls",
    name: "Дракон",
    description: "Угорь, сливочный сыр, огурец, авокадо и соус унаги",
    price: 429,
    weight: "260 г",
    image: "/images/dragon.webp",
  },
  {
    id: "margherita",
    category: "pizza",
    name: "Маргарита",
    description: "Томатный соус, моцарелла, томаты и базилик",
    price: 399,
    weight: "30 см",
    image: "/images/margherita.webp",
  },
  {
    id: "pepperoni",
    category: "pizza",
    name: "Пепперони",
    description: "Пепперони, моцарелла, томатный соус и орегано",
    price: 449,
    weight: "30 см",
    image: "/images/pepperoni.webp",
    popular: true,
  },
  {
    id: "four-cheeses",
    category: "pizza",
    name: "Четыре сыра",
    description: "Моцарелла, пармезан, дор блю и сливочный соус",
    price: 479,
    weight: "30 см",
    image: "/images/four-cheeses.webp",
  },
  {
    id: "meat-pizza",
    category: "pizza",
    name: "Мясная",
    description: "Ветчина, пепперони, курица, моцарелла и томатный соус",
    price: 529,
    weight: "30 см",
    image: "/images/meat-pizza.webp",
  },
  {
    id: "set-for-two",
    category: "sets",
    name: "Сет «На двоих»",
    description: "Филадельфия, Калифорния, запечённый с креветкой и авокадо маки",
    price: 1190,
    weight: "830 г",
    image: "/images/set-for-two.webp",
    popular: true,
  },
  {
    id: "set-company",
    category: "sets",
    name: "Сет «Большая компания»",
    description: "Шесть разных роллов, имбирь, васаби и соевый соус",
    price: 2390,
    weight: "1,6 кг",
    image: "/images/set-company.webp",
  },
  {
    id: "sea-buckthorn",
    category: "drinks",
    name: "Морс облепиховый",
    description: "Облепиха, апельсин и немного мёда",
    price: 149,
    weight: "300 мл",
    image: "/images/sea-buckthorn.webp",
  },
  {
    id: "yuzu-lemonade",
    category: "drinks",
    name: "Лимонад юдзу",
    description: "Юдзу, лайм, мята и сильногазированная вода",
    price: 179,
    weight: "350 мл",
    image: "/images/yuzu-lemonade.webp",
  },
];

export function formatPrice(value: number): string {
  return `${new Intl.NumberFormat("ru-RU").format(value)} ₽`;
}

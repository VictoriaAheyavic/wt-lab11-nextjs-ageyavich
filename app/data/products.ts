export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  isAvailable: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Ноутбук",
    category: "Компьютеры",
    description: "Мощный ультрабук для учёбы и разработки с экраном 15.6 дюймов.",
    price: 2500,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Мышь",
    category: "Периферия",
    description: "Беспроводная оптическая мышь с тихим кликом.",
    price: 80,
    isAvailable: true,
  },
  {
    id: 3,
    name: "Клавиатура",
    category: "Периферия",
    description: "Механическая клавиатура с подсветкой клавиш.",
    price: 150,
    isAvailable: false,
  },
];

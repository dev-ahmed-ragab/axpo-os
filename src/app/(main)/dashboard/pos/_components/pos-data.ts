export interface PosProduct {
  id: string;
  name: string;
  category: "Beverages" | "Bakery & Food" | "Electronics" | "Apparel" | "Accessories";
  price: number;
  sku: string;
  barcode: string;
  stock: number;
  iconName:
    | "coffee"
    | "croissant"
    | "cup-soda"
    | "pizza"
    | "headphones"
    | "cable"
    | "shirt"
    | "watch"
    | "glasses"
    | "package";
}

export const posCategories = ["All", "Beverages", "Bakery & Food", "Electronics", "Apparel", "Accessories"] as const;

export type PosCategory = (typeof posCategories)[number];

export const posProducts: PosProduct[] = [
  {
    id: "prod-1",
    name: "Artisan Cold Brew (16oz)",
    category: "Beverages",
    price: 4.75,
    sku: "BEV-001",
    barcode: "841029101",
    stock: 48,
    iconName: "coffee",
  },
  {
    id: "prod-2",
    name: "Matcha Oat Latte",
    category: "Beverages",
    price: 5.5,
    sku: "BEV-002",
    barcode: "841029102",
    stock: 35,
    iconName: "cup-soda",
  },
  {
    id: "prod-3",
    name: "Almond Butter Croissant",
    category: "Bakery & Food",
    price: 4.25,
    sku: "BAK-001",
    barcode: "841029103",
    stock: 22,
    iconName: "croissant",
  },
  {
    id: "prod-4",
    name: "Truffle Mushroom Flatbread",
    category: "Bakery & Food",
    price: 11.5,
    sku: "BAK-002",
    barcode: "841029104",
    stock: 18,
    iconName: "pizza",
  },
  {
    id: "prod-5",
    name: "Sparkling Hibiscus Tonic",
    category: "Beverages",
    price: 3.75,
    sku: "BEV-003",
    barcode: "841029105",
    stock: 60,
    iconName: "cup-soda",
  },
  {
    id: "prod-6",
    name: "Noise-Cancelling Earbuds Pro",
    category: "Electronics",
    price: 149.0,
    sku: "ELC-001",
    barcode: "841029106",
    stock: 14,
    iconName: "headphones",
  },
  {
    id: "prod-7",
    name: "Braided USB-C Cable (2m)",
    category: "Electronics",
    price: 19.5,
    sku: "ELC-002",
    barcode: "841029107",
    stock: 40,
    iconName: "cable",
  },
  {
    id: "prod-8",
    name: "AxpoOS Heavyweight Cotton Tee",
    category: "Apparel",
    price: 38.0,
    sku: "APP-001",
    barcode: "841029108",
    stock: 28,
    iconName: "shirt",
  },
  {
    id: "prod-9",
    name: "Minimalist Leather Cardholder",
    category: "Accessories",
    price: 45.0,
    sku: "ACC-001",
    barcode: "841029109",
    stock: 19,
    iconName: "watch",
  },
  {
    id: "prod-10",
    name: "Blue-Light Filter Acetate Glasses",
    category: "Accessories",
    price: 68.0,
    sku: "ACC-002",
    barcode: "841029110",
    stock: 16,
    iconName: "glasses",
  },
  {
    id: "prod-11",
    name: "Double Espresso Roast",
    category: "Beverages",
    price: 3.5,
    sku: "BEV-004",
    barcode: "841029111",
    stock: 55,
    iconName: "coffee",
  },
  {
    id: "prod-12",
    name: "Avocado & Sourdough Tartine",
    category: "Bakery & Food",
    price: 9.75,
    sku: "BAK-003",
    barcode: "841029112",
    stock: 25,
    iconName: "croissant",
  },
];

export type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: "Active" | "Low stock";
  icon: "headphones" | "keyboard" | "mouse" | "monitor" | "laptop";
};

export type Order = {
  id: string;
  customer: string;
  date: string;
  items: number;
  amount: number;
  status: "Completed" | "Processing" | "Pending" | "Cancelled";
};

export const initialProducts: Product[] = [
  {
    id: "p-001",
    name: "Wireless Headphone Pro",
    sku: "HP-001",
    category: "Electronics",
    price: 4990,
    stock: 56,
    status: "Active",
    icon: "headphones",
  },
  {
    id: "p-002",
    name: "Mechanical Keyboard TKL",
    sku: "KB-002",
    category: "Electronics",
    price: 2590,
    stock: 120,
    status: "Active",
    icon: "keyboard",
  },
  {
    id: "p-003",
    name: "Bluetooth Mouse",
    sku: "MS-003",
    category: "Accessories",
    price: 790,
    stock: 215,
    status: "Active",
    icon: "mouse",
  },
  {
    id: "p-004",
    name: '27" 4K Monitor',
    sku: "MN-004",
    category: "Displays",
    price: 12900,
    stock: 18,
    status: "Active",
    icon: "monitor",
  },
  {
    id: "p-005",
    name: "Laptop Stand (Aluminum)",
    sku: "LS-005",
    category: "Accessories",
    price: 1290,
    stock: 86,
    status: "Active",
    icon: "laptop",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-10824",
    customer: "Nattaya S.",
    date: "Nov 30, 2026",
    items: 2,
    amount: 7580,
    status: "Processing",
  },
  {
    id: "ORD-10823",
    customer: "Thanakorn P.",
    date: "Nov 30, 2026",
    items: 1,
    amount: 12900,
    status: "Completed",
  },
  {
    id: "ORD-10822",
    customer: "Pimchanok R.",
    date: "Nov 29, 2026",
    items: 3,
    amount: 5980,
    status: "Pending",
  },
  {
    id: "ORD-10821",
    customer: "Arthit W.",
    date: "Nov 29, 2026",
    items: 1,
    amount: 2590,
    status: "Completed",
  },
  {
    id: "ORD-10820",
    customer: "Sasithorn K.",
    date: "Nov 28, 2026",
    items: 2,
    amount: 6280,
    status: "Cancelled",
  },
  {
    id: "ORD-10819",
    customer: "Krit S.",
    date: "Nov 28, 2026",
    items: 1,
    amount: 4990,
    status: "Completed",
  },
];

export const topCategories = [
  { name: "Electronics", percentage: 42, color: "bg-[#642bfa]" },
  { name: "Accessories", percentage: 24, color: "bg-[#713df3]" },
  { name: "Displays", percentage: 18, color: "bg-[#875bf5]" },
  { name: "Others", percentage: 16, color: "bg-[#a18af5]" },
];

export const formatBaht = (value: number) =>
  `฿${value.toLocaleString("en-US")}`;

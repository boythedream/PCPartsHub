export type Category =
  | "CPU" | "GPU" | "RAM" | "SSD" | "HDD"
  | "Motherboard" | "PSU" | "Case" | "Cooling" | "Other";

export interface Product {
  id: string;
  name: string;
  category: Category;
  brand: string;
  price: number;
  quantity: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductFormData {
  name: string;
  category: Category;
  brand: string;
  price: number | string;
  quantity: number | string;
  description: string;
}

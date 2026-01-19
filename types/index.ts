export type Brand = "asics" | "nike" | "all";

export type Currency = {
  code: string;
  name: string;
  symbol: string;
  decimals: number;
};

export type Gender = "men" | "women" | "all";
export interface Product {
  brand: string;
  description: string;
  gender: string;
  id: number;
  image: string;
  price: number;
  rating: { rate: number; count: number };
  sizes: string[];
  title: string;
}

export interface Cart extends Product {
  quantity: number;
  size: string;
}

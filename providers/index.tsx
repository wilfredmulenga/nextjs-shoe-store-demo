"use client";

import initialProducts from "@/store-items";
import { Brand, Gender, Product } from "@/types";
import { createContext, ReactNode, useMemo, useState } from "react";

type DefaultState = {
  brand: Brand;
  gender: Gender;
  products: Product[];
  setBrand: React.Dispatch<React.SetStateAction<Brand>>;
  setGender: React.Dispatch<React.SetStateAction<Gender>>;
};

const defaultState: DefaultState = {
  brand: "all",
  gender: "all",
  products: [],
  setBrand: () => {},
  setGender: () => {},
};

export const AppContext = createContext<DefaultState>(defaultState);

export default function Provider({ children }: { children: ReactNode }) {
  const [gender, setGender] = useState<Gender>("all");
  const [brand, setBrand] = useState<Brand>("all");

  const products = useMemo(() => {
    let tempProducts = initialProducts as unknown as Product[];
    if (brand !== "all") {
      tempProducts = tempProducts.filter((pp) => pp.brand === brand);
    }
    if (gender !== "all") {
      tempProducts = tempProducts.filter((pp) => pp.gender === gender);
    }
    return tempProducts;
  }, [brand, gender]);

  return (
    <AppContext.Provider
      value={{ brand, gender, products, setBrand, setGender }}
    >
      {children}
    </AppContext.Provider>
  );
}

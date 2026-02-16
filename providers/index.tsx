"use client";

import initialProducts from "@/store-items";
import { Brand, Cart, Gender, Product } from "@/types";
import { createContext, ReactNode, useMemo, useState } from "react";
import currency from "currency.js";
import { useEffect } from "react";
import { fetchCart, saveCart, getOrCreateSessionId } from "../utils/session";

type DefaultState = {
  brand: Brand;
  cart: Cart;
  cartCount: number;
  cartTotal: number;
  gender: Gender;
  products: Product[];
  setBrand: React.Dispatch<React.SetStateAction<Brand>>;
  setCart: React.Dispatch<React.SetStateAction<Cart>>;
  setGender: React.Dispatch<React.SetStateAction<Gender>>;
};

const defaultState: DefaultState = {
  brand: "all",
  cart: [],
  cartCount: 0,
  cartTotal: 0,
  gender: "all",
  products: [],
  setBrand: () => {},
  setCart: () => {},
  setGender: () => {},
};

export const AppContext = createContext<DefaultState>(defaultState);

export default function Provider({ children }: { children: ReactNode }) {
  const [gender, setGender] = useState<Gender>("all");
  const [brand, setBrand] = useState<Brand>("all");
  const [cart, setCart] = useState<Cart>([]);

  useEffect(() => {
    getOrCreateSessionId();
    (async () => {
      const dbCart = await fetchCart();
      if (dbCart && dbCart.length > 0) setCart(dbCart);
    })();
  }, []);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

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

  const cartCount = useMemo(() => cart.length, [cart]);
  const cartTotal = useMemo(
    () =>
      Number(
        cart.reduce(
          (acc, currentValue) =>
            currency(acc).add(
              currency(currentValue.price).multiply(currentValue.quantity),
            ),
          currency(0),
        ).value,
      ),
    [cart],
  );

  return (
    <AppContext.Provider
      value={{
        brand,
        cart,
        cartCount,
        cartTotal,
        gender,
        products,
        setBrand,
        setCart,
        setGender,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

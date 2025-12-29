"use client";
import { useContext } from "react";
import ProductItem from "@/components/productItem";
import { AppContext } from "@/providers";

export default function ProductList() {
  const { products } = useContext(AppContext);

  return (
    <div className="grid grid-cols-3 gap-x-4 gap-y-6">
      {products.map((item, index) => (
        <ProductItem
          id={item.id}
          key={index}
          image={item.image}
          price={item.price}
          title={item.title}
        />
      ))}
    </div>
  );
}

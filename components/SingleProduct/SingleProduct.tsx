"use client";

import { AppContext } from "@/providers";
import { Product } from "@/types";
import currency from "currency.js";
import Image from "next/image";
import { useState, useContext, useEffect } from "react";

type Props = {
  product: Product;
};
export default function SingleProduct({ product }: Props) {
  const { setCart } = useContext(AppContext);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [addedToCart, setAddedToCart] = useState(false);
  const { brand, description, id, image, price, sizes, title } = product;

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAddedToCart(false);
  }, [selectedSize]);

  const addToCart = () => {
    setCart((prevCartItems) => {
      const itemAlreadyInCart = prevCartItems.find(
        (item) => item.id === id && item.size === selectedSize,
      );
      if (itemAlreadyInCart) {
        const indexOfItem = prevCartItems.indexOf(itemAlreadyInCart);

        return [
          ...prevCartItems.slice(0, indexOfItem),
          {
            ...itemAlreadyInCart,
            quantity: itemAlreadyInCart.quantity + 1,
          },
          ...prevCartItems.slice(indexOfItem + 1),
        ];
      }
      return [
        ...prevCartItems,
        { ...product, size: selectedSize, quantity: 1 },
      ];
    });
    setAddedToCart(true);
  };
  return (
    <div className="flex flex-row justify-center">
      <div className="w-1/3">
        <Image
          loading="eager"
          className="rounded-l-md"
          src={image}
          width={600}
          height={800}
          alt="image"
        />
      </div>
      <div className="flex flex-col w-1/3 border border-solid border-[#242424] rounded-md p-2 justify-between">
        <div>
          <p className="font-bold">{brand}</p>
          <p className="font-bold text-lg">{title}</p>
          <p className="text-sm">{description}</p>
          <p className="font-bold">{currency(price).format()}</p>
        </div>

        <div className="flex flex-col gap-y-4">
          <div className="grid grid-cols-4 gap-2.5 justify-center">
            {sizes.map((size, index) => (
              <button
                key={index}
                className={`flex items-center justify-center border border-solid border-[#242424] px-1 py-1.5 bg-black rounded transition duration-150 ease hover:border-[#7F7F7F] cursor-pointer ${
                  selectedSize === size ? "bg-white text-black" : ""
                }`}
                onClick={() => setSelectedSize(size)}
              >
                <span>{size}</span>
              </button>
            ))}
          </div>
          <button
            className={`flex items-center justify-center border border-solid border-[#242424] px-1 py-1.5 bg-black rounded transition duration-150 ease hover:border-[#7F7F7F] cursor-pointer ${
              addedToCart && selectedSize ? "bg-white text-black" : ""
            }`}
            disabled={!selectedSize}
            onClick={() => addToCart()}
          >
            {addedToCart && selectedSize ? "Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

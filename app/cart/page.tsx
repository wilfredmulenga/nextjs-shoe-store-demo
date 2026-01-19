"use client";

import { AppContext } from "@/providers";
import { useContext } from "react";
import Image from "next/image";
import currency from "currency.js";

export default function Cart() {
  const { cart, cartTotal } = useContext(AppContext);
  return (
    <div className="min-h-screen flex gap-8">
      <div className="flex w-2/3 flex-col items-center gap-2">
        <div className="w-full grid grid-cols-7 px-2">
          <p className="col-span-4 font-bold">Item</p>
          <p className="font-bold">Unit Price</p>
          <p className="font-bold">Quantity</p>
          <p className="font-bold">Total</p>
        </div>
        {cart.map((item, index) => (
          <div
            className="grid grid-cols-7 w-full border border-solid border-[#242424] rounded-md items-center"
            key={index}
          >
            <div className="flex items-center gap-2 col-span-4">
              <Image
                className="rounded-l-md"
                src={item.image}
                alt={item.title}
                width={100}
                height={100}
              />
              <div className="flex flex-col justify-center pr-2">
                <p>{item.brand}</p>
                <p>{item.title}</p>
                <p>Size: {item.size}</p>
              </div>
            </div>
            <div>
              <p>{currency(item.price).format()}</p>
            </div>
            <div>
              <p>{item.quantity}</p>
            </div>
            <div>
              <p>
                {currency(item.price * item.quantity, {
                  symbol: "$",
                  precision: 2,
                }).format()}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <p className="font-bold">Checkout</p>
        <div className="flex flex-col border border-solid border-[#242424] rounded-md p-2 gap-6">
          <div className="flex flex-col gap-2">
            <p>Have a coupon?</p>
            <div className="flex gap-2">
              <input className="bg-[#e3e5e5] text-black w-2/3" type="text" />
              <button className="w-1/3 bg-blue-400 rounded-3xl cursor-pointer">
                APPLY
              </button>
            </div>
          </div>
          <div className="flex justify-between">
            <p>Sub-Total</p>
            <p>{currency(cartTotal).format()}</p>
          </div>
          <div>
            <div className="flex justify-between border-solid border-t border-b border-[#242424] py-2 ">
              <p>Total</p>
              <p>{currency(cartTotal).format()}</p>
            </div>
            <br />
          </div>
          <div>
            <button className="w-full bg-blue-400 rounded-3xl py-2 cursor-pointer">
              PURCHASE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

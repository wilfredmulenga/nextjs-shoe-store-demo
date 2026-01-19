"use client";

import { AppContext } from "@/providers";
import Image from "next/image";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useContext } from "react";

const logoImage = "/logo.svg";

export default function Navbar() {
  const { cartCount } = useContext(AppContext);
  return (
    <div className="w-full flex py-4 px-16 justify-between">
      <div className="flex cursor-pointer">
        <Link href="/">
          <Image src={logoImage} alt="Logo" width={60} height={60} />
        </Link>
      </div>
      <div className="flex items-center">
        <h3 className="font-bold">SHOES ONLINE</h3>
      </div>
      <Link href="/cart" className="flex justify-center">
        <div className="flex w-10 justify-center relative">
          <ShoppingCartIcon width={24} />
          {cartCount > 0 && (
            <span className="absolute flex items-center bg-[#0072F5] text-sm font-bold text-[#EDEDED] justify-center w-5 rounded-full top-2 -right-0.75">
              {cartCount}
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}

"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";
import { useCartStore } from "../utils/store";

const CartIcon = () => {
  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);
  const { totalItems } = useCartStore();
  return (
    <Link href="/cart" className="flex items-center gap-4">
      <div className="relative w-8 h-8 md:w-5 md:h-5">
        <Image alt="fill" src="/cart.png" fill></Image>
      </div>
      <span>Cart [{totalItems}]</span>
    </Link>
  );
};

export default CartIcon;

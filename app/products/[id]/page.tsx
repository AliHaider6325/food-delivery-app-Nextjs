import DeleteButton from "@/src/components/DeleteButton";
import Price from "@/src/components/Price";
import { singleProduct } from "@/src/data";
import { ProductType } from "@/src/types/types";
import Image from "next/image";
import React from "react";

async function getData(id: string) {
  const res = await fetch(`http://localhost:3000/api/products/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed");
  }
  return res.json();
}

const SingleProduct = async ({ params }: { params: { id: string } }) => {
  const singleProduct: ProductType = await getData(params.id);
  return (
    <div className="p-4 lg:px-20 xl:px-40 h-screen flex flex-col justify-around text-red-500 md:flex-row">
      {singleProduct.img && (
        <div className="relative w-full h-1/2">
          <Image
            src={singleProduct.img}
            alt={""}
            fill
            className="object-contain"
          ></Image>
        </div>
      )}
      <div className="h-1/2 flex flex-col gap-4">
        <h1 className="text-3xl font-bold uppercase">{singleProduct.title}</h1>
        <p>{singleProduct.desc}</p>
        <Price product={singleProduct} />
      </div>
      <DeleteButton id={singleProduct.id}></DeleteButton>
    </div>
  );
};

export default SingleProduct;

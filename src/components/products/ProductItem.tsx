import { IProduct } from "@/interfaces/product.interface";
import Image from "next/image";
import React from "react";
// import { Button } from "../ui/button";
import { Star } from "lucide-react";
import Link from "next/link";
import AddToCartBtn from "./AddToCartBtn";

function ProductItem({ product }: { product: IProduct }) {
  return (
    <div className="">
      <picture className="relative group overflow-hidden">
        <Link href={`/products/${product._id}`}>
          <Image
            src={product.imageCover}
            alt={product.title}
            width={270}
            height={260}
            loading="lazy"
            className="w-full h-[15.625rem] object-contain bg-gray-100 mb-4"
          />
        </Link>
        <AddToCartBtn
          className="w-full cursor-pointer absolute bottom-0 translate-y-full group-hover:translate-y-0 invisible group-hover:visible "
          productId={product._id}
        />
      </picture>
      <Link href={`/products/${product.id}`}>
        <h3 className="font-medium mb-2 line-clamp-1">{product.title}</h3>
      </Link>
      <Link href={`/products/${product._id}`}>
        <div className="flex items-center gap-x-4">
          <span className="font-medium text-red-500">{product.price} EGP</span>
          <div className="flex items-center gap-x-1">
            <Star className="text-yellow-400 fill-yellow-400 " />
            <span className="text-sm font-semibold text-gray-500">
              {product.ratingsAverage}
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default ProductItem;

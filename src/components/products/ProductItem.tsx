import { IProduct } from "@/interfaces/product.interface";
import Image from "next/image";
import React from "react";
import { Star } from "lucide-react";
import Link from "next/link";
import AddToCartBtn from "./AddToCartBtn";

function ProductItem({ product }: { product: IProduct }) {
  return (
    <div className="group bg-card rounded-2xl border border-[#e8e8e4] p-3.5 shadow-2xs hover:shadow-lg hover:border-[#FFCC4D] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="relative aspect-square bg-[#F7F7F4] rounded-xl overflow-hidden mb-3.5 flex items-center justify-center p-3">
          <Link
            href={`/products/${product._id}`}
            className="w-full h-full flex items-center justify-center"
          >
            <Image
              src={product.imageCover}
              alt={product.title}
              width={270}
              height={260}
              loading="lazy"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <div className="absolute inset-x-2 bottom-2 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out">
            <AddToCartBtn
              className="w-full rounded-xl py-2 text-xs font-semibold shadow-md bg-[#FF9137] hover:bg-[#FF9137]/90 text-white"
              productId={product._id}
            />
          </div>
        </div>

        <Link href={`/products/${product._id || product.id}`}>
          <h3 className="text-sm font-semibold text-[#2B2B2B] group-hover:text-[#FF9137] transition-colors line-clamp-1 mb-2">
            {product.title}
          </h3>
        </Link>
      </div>

      <Link
        href={`/products/${product._id || product.id}`}
        className="flex items-center justify-between pt-2 border-t border-[#e8e8e4]/60"
      >
        <span className="text-base font-bold text-[#2B2B2B]">
          {product.price}{" "}
          <span className="text-xs font-medium text-[#5F5F5F]">EGP</span>
        </span>
        <div className="flex items-center gap-1 bg-[#FFFC8C]/30 px-2 py-0.5 rounded-lg">
          <Star className="size-3.5 text-[#FFCC4D] fill-[#FFCC4D]" />
          <span className="text-xs font-semibold text-[#2B2B2B]">
            {product.ratingsAverage}
          </span>
        </div>
      </Link>
    </div>
  );
}

export default ProductItem;

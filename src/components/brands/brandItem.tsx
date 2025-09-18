import Image from "next/image";
import React from "react";
import { IBrand } from "@/interfaces/brand.interface";

function BrandItem({ brand }: { brand: IBrand }) {
  return (
    <div className="">
      <picture className="relative group overflow-hidden">
        <Image
          src={brand.image}
          alt={brand.name}
          width={270}
          height={260}
          loading="lazy"
          className="w-full h-[15.625rem] object-contain bg-gray-100 mb-4"
        />
      </picture>

      <h3 className="font-medium mb-2 line-clamp-1">{brand.name}</h3>
    </div>
  );
}

export default BrandItem;

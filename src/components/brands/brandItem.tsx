import Image from "next/image";
import React from "react";
import { IBrand } from "@/interfaces/brand.interface";

function BrandItem({ brand }: { brand: IBrand }) {
  return (
    <div className="group bg-card rounded-2xl border border-[#e8e8e4] p-4 hover:border-[#FFCC4D] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer">
      <div className="w-full aspect-square bg-[#F7F7F4] rounded-xl overflow-hidden flex items-center justify-center p-4 mb-3 relative">
        <Image
          src={brand.image}
          alt={brand.name}
          width={270}
          height={260}
          loading="lazy"
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <h3 className="text-sm font-semibold text-[#2B2B2B] group-hover:text-[#FF9137] transition-colors line-clamp-1">
        {brand.name}
      </h3>
    </div>
  );
}

export default BrandItem;

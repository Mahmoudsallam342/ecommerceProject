import { ICategory } from "@/interfaces/category.interface";
import getCategories from "@/services/categories.services";
import SectionTitle from "@/shared/SectionTitle";
import Image from "next/image";
import Link from "next/link";
import React from "react";

async function CategoriesPage() {
  const response = await getCategories();
  const categories: ICategory[] = response?.data || [];

  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <SectionTitle title="Categories" subtitle="All Categories" />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 md:gap-8">
          {categories &&
            categories.map((cat) => (
              <Link
                key={cat._id}
                href={`/products`}
                className="group bg-card rounded-2xl border border-[#e8e8e4] p-4 hover:border-[#FFCC4D] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer"
              >
                <div className="w-full aspect-square bg-[#F7F7F4] rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3 relative">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    width={270}
                    height={260}
                    loading="lazy"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-sm font-semibold text-[#2B2B2B] group-hover:text-[#FF9137] transition-colors line-clamp-1">
                  {cat.name}
                </h3>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}

export default CategoriesPage;

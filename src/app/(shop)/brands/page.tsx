import SectionTitle from "@/shared/SectionTitle";
import React from "react";
import getBrands from "@/services/brands.services";
import BrandItem from "@/components/brands/brandItem";
import { IBrand } from "@/interfaces/brand.interface";

async function BrandsPage() {
  const { data: brands }: { data: IBrand[] } = await getBrands();

  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <SectionTitle title="Brands" subtitle="All Brands" />

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {brands &&
            brands.map((brand) => <BrandItem key={brand._id} brand={brand} />)}
        </div>
      </div>
    </section>
  );
}

export default BrandsPage;

import SectionTitle from "@/shared/SectionTitle";
import React from "react";
import getBrands from "@/services/brands.services";
import BrandItem from "@/components/brands/brandItem";
import { IBrand } from "@/interfaces/brand.interface";
async function ProductsPagge() {
  const { data: brands }: { data: IBrand[] } = await getBrands();
  // console.log(brands);

  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle title={"Our Brands"} subtitle={"Explore Our Brands"} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15">
          {brands &&
            brands.map((brand) => <BrandItem key={brand._id} brand={brand} />)}
        </div>
      </div>
    </section>
  );
}

export default ProductsPagge;

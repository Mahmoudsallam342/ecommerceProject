import SectionTitle from "@/shared/SectionTitle";
import { Separator } from "@radix-ui/react-separator";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import getBrands from "@/services/brands.services";
import { IBrand } from "@/interfaces/brand.interface";
import BrandItem from "../brands/brandItem";

async function BrandsSection() {
  try {
    const response = await getBrands(8);
    const brands: IBrand[] = response?.data || [];

    // console.log("brands", brands);

    return (
      <section className="py-12">
        <div className="container">
          <SectionTitle title={"Our Brands"} subtitle={"Explore Our Brands"} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15">
            {brands &&
              brands.length > 0 &&
              brands.map((brand) => (
                <BrandItem key={brand._id} brand={brand} />
              ))}
          </div>

          {brands && brands.length > 0 && (
            <div className="flex justify-center">
              <Button className="" variant={"destructive"} asChild>
                <Link href={"/brands"}> View All brands</Link>
              </Button>
            </div>
          )}

          <Separator />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching brands:", error);
    return (
      <section className="py-12">
        <div className="container">
          <SectionTitle title={"Our Brands"} subtitle={"Explore Our Brands"} />
          <p className="text-center text-gray-500">
            Unable to load brands at the moment.
          </p>
          <Separator />
        </div>
      </section>
    );
  }
}

export default BrandsSection;

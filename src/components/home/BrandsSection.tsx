import SectionTitle from "@/shared/SectionTitle";
import { Separator } from "@/components/ui/separator";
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

    return (
      <section className="py-12 md:py-16">
        <div className="container">
          <SectionTitle title="Our Brands" subtitle="Explore Our Brands" />

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12">
            {brands &&
              brands.length > 0 &&
              brands.map((brand) => (
                <BrandItem key={brand._id} brand={brand} />
              ))}
          </div>

          {brands && brands.length > 0 && (
            <div className="flex justify-center">
              <Button size="lg" className="rounded-xl px-8" asChild>
                <Link href="/brands">View All Brands</Link>
              </Button>
            </div>
          )}

          <Separator className="mt-16 opacity-60" />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching brands:", error);
    return (
      <section className="py-12 md:py-16">
        <div className="container">
          <SectionTitle title="Our Brands" subtitle="Explore Our Brands" />
          <div className="p-8 text-center bg-card rounded-2xl border border-border">
            <p className="text-sm text-muted-foreground">
              Unable to load brands at the moment.
            </p>
          </div>
          <Separator className="mt-16 opacity-60" />
        </div>
      </section>
    );
  }
}

export default BrandsSection;

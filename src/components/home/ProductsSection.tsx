import { IProduct } from "@/interfaces/product.interface";
import getProducts from "@/services/products.services";
import SectionTitle from "@/shared/SectionTitle";
import { Separator } from "@/components/ui/separator";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import ProductItem from "../products/ProductItem";

async function ProductsSection() {
  try {
    const response = await getProducts(8);
    const products: IProduct[] = response?.data || [];

    return (
      <section className="py-12 md:py-16">
        <div className="container">
          <SectionTitle
            title="Our Products"
            subtitle="Explore Our Products"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12">
            {products &&
              products.length > 0 &&
              products.map((product) => (
                <ProductItem key={product._id} product={product} />
              ))}
          </div>

          {products && products.length > 0 && (
            <div className="flex justify-center">
              <Button size="lg" className="rounded-xl px-8" asChild>
                <Link href="/products">View All Products</Link>
              </Button>
            </div>
          )}

          <Separator className="mt-16 opacity-60" />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return (
      <section className="py-12 md:py-16">
        <div className="container">
          <SectionTitle
            title="Our Products"
            subtitle="Explore Our Products"
          />
          <div className="p-8 text-center bg-card rounded-2xl border border-border">
            <p className="text-sm text-muted-foreground">
              Unable to load products at the moment. Please try again later.
            </p>
          </div>
          <Separator className="mt-16 opacity-60" />
        </div>
      </section>
    );
  }
}

export default ProductsSection;

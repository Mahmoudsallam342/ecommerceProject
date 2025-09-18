import { IProduct } from "@/interfaces/product.interface";
import getProducts from "@/services/products.services";
import SectionTitle from "@/shared/SectionTitle";
import { Separator } from "@radix-ui/react-separator";
import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import ProductItem from "../products/ProductItem";

async function ProductsSection() {
  try {
    const response = await getProducts(8);
    const products: IProduct[] = response?.data || [];

    // console.log("products", products);

    return (
      <section className="py-12">
        <div className="container">
          <SectionTitle
            title={"Our Products"}
            subtitle={"Explore Our Products"}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15">
            {products &&
              products.length > 0 &&
              products.map((product) => (
                <ProductItem key={product._id} product={product} />
              ))}
          </div>

          {products && products.length > 0 && (
            <div className="flex justify-center">
              <Button className="" variant={"destructive"} asChild>
                <Link href={"/products"}> View All Products</Link>
              </Button>
            </div>
          )}

          <Separator />
        </div>
      </section>
    );
  } catch (error) {
    console.error("Error fetching products:", error);
    return (
      <section className="py-12">
        <div className="container">
          <SectionTitle
            title={"Our Products"}
            subtitle={"Explore Our Products"}
          />
          <p className="text-center text-gray-500">
            Unable to load products at the moment.
          </p>
          <Separator />
        </div>
      </section>
    );
  }
}

export default ProductsSection;

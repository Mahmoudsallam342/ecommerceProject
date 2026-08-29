import { IProduct } from "@/interfaces/product.interface";
import getProducts from "@/services/products.services";
import SectionTitle from "@/shared/SectionTitle";
import React from "react";
import ProductItem from "@/components/products/ProductItem";

async function ProductsPage() {
  const { data: products }: { data: IProduct[] } = await getProducts();

  return (
    <section className="py-12 md:py-16">
      <div className="container">
        <SectionTitle
          title="Catalog"
          subtitle="All Products"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products &&
            products.map((product) => (
              <ProductItem key={product._id} product={product} />
            ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;

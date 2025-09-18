import { IProduct } from "@/interfaces/product.interface";
import getProducts from "@/services/products.services";
import SectionTitle from "@/shared/SectionTitle";
import React from "react";
import ProductItem from "@/components/products/ProductItem";
async function ProductsPagge() {
  const { data: products }: { data: IProduct[] } = await getProducts();
  // console.log(products);

  return (
    <section className="py-12">
      <div className="container">
        <SectionTitle
          title={"Our Products"}
          subtitle={"Explore Our Products"}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15">
          {products &&
            products.map((product) => (
              <ProductItem key={product._id} product={product} />
            ))}
        </div>
      </div>
    </section>
  );
}

export default ProductsPagge;

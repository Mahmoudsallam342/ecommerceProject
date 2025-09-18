import AddToCartBtn from "@/components/products/AddToCartBtn";
import ProductItem from "@/components/products/ProductItem";
import ProductsDetailsSlider from "@/components/products/ProductsDetailsSlider";
import { Button } from "@/components/ui/button";
import { IProduct } from "@/interfaces/product.interface";
import getProducts, { getProductsDetails } from "@/services/products.services";
import SectionTitle from "@/shared/SectionTitle";
import { Heart, RefreshCcw, Star, Truck } from "lucide-react";
import React from "react";

async function ProductDetails({
  params: { productId },
}: {
  params: { productId: string };
}) {
  // console.log(productId);
  const { data: product }: { data: IProduct } = await getProductsDetails(
    productId
  );
  // console.log(product);
  const { data: products }: { data: IProduct[] } = await getProducts(
    8,
    product.category._id
  );
  return (
    <>
      <section className="py-20">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ProductsDetailsSlider images={product.images} />
            </div>
            <div className="lg:col-span-1">
              <div className="">
                {/* =======titlle====== */}
                <h2 className="font-semibold text-2xl mb-4">{product.title}</h2>
                {/* ======= rating====== */}
                <div className="flex gap-2 mb-2 items-center">
                  <div className="flex items-center gap-x-1">
                    <Star className="text-yellow-400 fill-yellow-400 " />
                    <span className="text-sm font-semibold text-gray-500">
                      {product.ratingsAverage}
                    </span>
                  </div>
                  <span className="text-sm text-gray-300">
                    ({product.ratingsQuantity} reviwes)
                  </span>
                </div>
                {/* =======price====== */}
                <div className="text-2xl  ">{product.price} EGP</div>
                {/* =======description====== */}
                <div className="text-sm border-b border-b-gray-400  py-4 mb-6">
                  {product.description}
                </div>
                {/* ===========button=========== */}
                <div className="flex gap-5 mb-10">
                  <AddToCartBtn
                    className="grow cursor-pointer"
                    variant={"destructive"}
                    productId={product._id}
                  />
                  <Button variant={"outline"}>
                    <Heart />
                  </Button>
                </div>
                <ul className="border border-black/50 divide-y divide-black/50">
                  <li className="p-5 flex gap-4">
                    <Truck size={40} />
                    <div className="font-medium">
                      <p className="mb-2">Free Delivery</p>
                      <span className="text-sm">
                        Enter your postal code for Delivery Availability
                      </span>
                    </div>
                  </li>
                  <li className="p-5 flex gap-4">
                    <RefreshCcw size={40} />
                    <div className="font-medium">
                      <p className="mb-2">Return Delivery</p>
                      <span className="text-sm">
                        Free 30 Days Delivery Returns. Details
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <SectionTitle
            title="Related Products"
            subtitle="Related items for you"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-15 mb-15">
            {products &&
              products.map((product) => (
                <ProductItem key={product._id} product={product} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;

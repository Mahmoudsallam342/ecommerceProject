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
  params,
}: {
  params: Promise<{ productId: string }> | { productId: string };
}) {
  const resolvedParams = await params;
  const { productId } = resolvedParams;

  const { data: product }: { data: IProduct } = await getProductsDetails(
    productId
  );
  const { data: products }: { data: IProduct[] } = await getProducts(
    8,
    product?.category?._id
  );

  return (
    <>
      <section className="py-12 md:py-16">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Gallery (7 cols) */}
            <div className="lg:col-span-7">
              <ProductsDetailsSlider images={product.images} />
            </div>

            {/* Product Info (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6 bg-card p-6 sm:p-8 rounded-2xl border border-[#e8e8e4] shadow-2xs">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FF9137]">
                  {product.category?.name || "Exclusive Collection"}
                </span>
                <h1 className="font-bold text-2xl sm:text-3xl text-[#2B2B2B] tracking-tight mt-1 mb-3">
                  {product.title}
                </h1>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 bg-[#FFFC8C]/30 px-2.5 py-1 rounded-lg">
                    <Star className="size-4 text-[#FFCC4D] fill-[#FFCC4D]" />
                    <span className="text-xs font-bold text-[#2B2B2B]">
                      {product.ratingsAverage}
                    </span>
                  </div>
                  <span className="text-xs text-[#5F5F5F]">
                    ({product.ratingsQuantity} reviews)
                  </span>
                  {/* Mint Highlight Badge for In Stock */}
                  <span className="text-xs font-bold text-[#2B2B2B] bg-[#70FFD2] px-2.5 py-0.5 rounded-full">
                    In Stock
                  </span>
                </div>

                {/* Price */}
                <div className="text-3xl font-extrabold text-[#2B2B2B] mb-4">
                  {product.price}{" "}
                  <span className="text-sm font-medium text-[#5F5F5F]">
                    EGP
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm leading-relaxed text-[#5F5F5F] py-4 border-t border-[#e8e8e4]">
                  {product.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <AddToCartBtn
                  className="flex-1 h-12 rounded-xl text-sm font-semibold shadow-md bg-[#FF9137] hover:bg-[#FF9137]/90 text-white"
                  productId={product._id}
                />
                <Button
                  variant="outline"
                  size="icon"
                  className="h-12 w-12 rounded-xl shrink-0 border-[#e8e8e4] hover:border-[#FFCC4D] hover:text-[#FF9137]"
                >
                  <Heart className="size-5" />
                </Button>
              </div>

              {/* Perks / Guarantees Card */}
              <div className="bg-[#f6f6f2] rounded-xl border border-[#e8e8e4] divide-y divide-[#e8e8e4]">
                <div className="p-4 flex gap-3.5 items-center">
                  <div className="p-2.5 rounded-xl bg-card border border-[#e8e8e4] text-[#FF9137] shrink-0">
                    <Truck className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2B2B]">
                      Free & Fast Delivery
                    </h4>
                    <p className="text-xs text-[#5F5F5F]">
                      Free shipping on all standard orders over 500 EGP
                    </p>
                  </div>
                </div>

                <div className="p-4 flex gap-3.5 items-center">
                  <div className="p-2.5 rounded-xl bg-card border border-[#e8e8e4] text-[#FF9137] shrink-0">
                    <RefreshCcw className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2B2B]">
                      Hassle-Free Returns
                    </h4>
                    <p className="text-xs text-[#5F5F5F]">
                      Enjoy 30 days easy return and exchange guarantee
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      {products && products.length > 0 && (
        <section className="py-12 md:py-16 bg-[#f6f6f2]/50 border-t border-[#e8e8e4]">
          <div className="container">
            <SectionTitle
              title="Related Products"
              subtitle="You Might Also Like"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {products.map((p) => (
                <ProductItem key={p._id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default ProductDetails;

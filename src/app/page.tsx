import BrandsSection from "@/components/home/BrandsSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import MainSlider from "@/components/home/MainSlider";
import ProductsSection from "@/components/home/ProductsSection";
import MainLoader from "@/shared/MainLoader";
import React, { Suspense } from "react";

function page() {
  return (
    <div>
      <MainSlider />
      <Suspense fallback={<MainLoader />}>
        <CategoriesSection />
      </Suspense>
      <Suspense fallback={<MainLoader />}>
        <ProductsSection />
      </Suspense>
      <Suspense fallback={<MainLoader />}>
        <BrandsSection />
      </Suspense>
    </div>
  );
}

export default page;

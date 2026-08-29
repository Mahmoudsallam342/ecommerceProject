"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { ICategory } from "@/interfaces/category.interface";

const swiperOptions = {
  pagination: {
    clickable: true,
  },
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  modules: [Pagination, Autoplay],
  spaceBetween: 16,
  slidesPerView: 2,
  breakpoints: {
    640: {
      spaceBetween: 16,
      slidesPerView: 3,
    },
    768: {
      spaceBetween: 20,
      slidesPerView: 4,
    },
    1024: {
      spaceBetween: 24,
      slidesPerView: 5,
    },
    1280: {
      spaceBetween: 24,
      slidesPerView: 6,
    },
  },
};

function CategoriesSlider({ categories }: { categories: ICategory[] }) {
  return (
    <Swiper className="categoriesSlider pb-8" {...swiperOptions}>
      {categories.map((cat) => (
        <SwiperSlide key={cat._id}>
          <div className="group bg-card rounded-2xl border border-[#e8e8e4] p-4 hover:border-[#FFCC4D] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer">
            <div className="w-full aspect-square bg-[#F7F7F4] rounded-xl overflow-hidden flex items-center justify-center p-3 mb-3 relative">
              <Image
                src={cat.image}
                alt={cat.name}
                width={270}
                height={260}
                loading="lazy"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="text-sm font-semibold text-[#2B2B2B] group-hover:text-[#FF9137] transition-colors line-clamp-1">
              {cat.name}
            </h3>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default CategoriesSlider;

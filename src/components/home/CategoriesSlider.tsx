"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import Image from "next/image";
import { ICategory } from "@/interfaces/category.interface";
const swiperOptions = {
  pagination: {
    clickable: true,
    bulletClass: "swiper-pagination-bullet !size-4 border-2",
    bulletActiveClass:
      "swiper-pagination-bullet-active !bg-red-500 border-white",
  },
  loop: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  modules: [Pagination, Autoplay],
  spaceBetween: 0,
  slidesPerView: 1,
  breakpoints: {
    640: {
      spaceBetween: 5,
      slidesPerView: 2,
    },
    768: {
      spaceBetween: 10,
      slidesPerView: 3,
    },
    1200: {
      spaceBetween: 15,
      slidesPerView: 4,
    },
    1400: {
      spaceBetween: 20,
      slidesPerView: 6,
    },
  },
};
function CategoriesSlider({ categories }: { categories: ICategory[] }) {
  return (
    <Swiper className="categoriesSlider mb-20" {...swiperOptions}>
      {categories.map((cat) => (
        <SwiperSlide key={cat._id} className="mb-8">
          <Image
            src={cat.image}
            alt={cat.name}
            width={270}
            height={260}
            loading="lazy"
            className="w-full h-[15.625rem] object-contain bg-gray-100 mb-4"
          />
          <h3 className="font-medium">{cat.name}</h3>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default CategoriesSlider;

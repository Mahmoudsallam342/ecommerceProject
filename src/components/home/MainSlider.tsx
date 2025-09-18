"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import slide1 from "@/assets/images/slider-image-1.jpeg";
import slide2 from "@/assets/images/slider-image-2.jpeg";
import slide3 from "@/assets/images/slider-image-3.jpeg";
import Image from "next/image";
// import path from "path";
const swiperOptions = {
  pagination: {
    clickable: true,
    bulletClass: "swiper-pagination-bullet !size-4 border-2",
    bulletActiveClass:
      "swiper-pagination-bullet-active !bg-red-500 border-white",
  },
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  modules: [Pagination, Autoplay],
  // spaceBetween: 50,
  // slidesPerView: 1,
  // onSlideChange: () => console.log("slide change"),
  // onSwiper: (swiper) => console.log(swiper),
};
const images = [
  {
    path: slide1.src,
    label: "slide",
  },
  {
    path: slide2.src,
    label: "slide",
  },
  {
    path: slide3.src,
    label: "slide",
  },
];
function MainSlider() {
  return (
    <section>
      <div className="container mx-auto">
        <div>
          <Swiper {...swiperOptions}>
            {images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <Image
                  src={img.path}
                  alt={img.label}
                  width={500}
                  height={200}
                  loading="lazy"
                  className="w-full h-[21.5rem] object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default MainSlider;

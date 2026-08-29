"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import slide1 from "@/assets/images/slider-image-1.jpeg";
import slide2 from "@/assets/images/slider-image-2.jpeg";
import slide3 from "@/assets/images/slider-image-3.jpeg";
import Image from "next/image";

const swiperOptions = {
  pagination: {
    clickable: true,
  },
  loop: true,
  autoplay: {
    delay: 3500,
    disableOnInteraction: false,
  },
  modules: [Pagination, Autoplay],
};

const images = [
  {
    path: slide1.src,
    label: "Seasonal Fashion Collection",
  },
  {
    path: slide2.src,
    label: "Exclusive Electronics & Gadgets",
  },
  {
    path: slide3.src,
    label: "Modern Lifestyle Essentials",
  },
];

function MainSlider() {
  return (
    <section className="py-4 sm:py-6">
      <div className="container mx-auto">
        <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-border/60 shadow-sm bg-card">
          <Swiper {...swiperOptions} className="w-full">
            {images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <div className="relative w-full h-[18rem] sm:h-[24rem] md:h-[28rem] bg-secondary/30">
                  <Image
                    src={img.path}
                    alt={img.label}
                    fill
                    priority={idx === 0}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default MainSlider;

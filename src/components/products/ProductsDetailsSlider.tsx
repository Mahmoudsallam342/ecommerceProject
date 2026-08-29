"use client";
import React, { useState } from "react";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import type { Swiper as SwiperType } from "swiper";

import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import Image from "next/image";

export default function ProductsDetailsSlider({
  images,
}: {
  images: string[];
}) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4 items-start">
      {/* Thumbnails Swiper */}
      <div className="w-full md:w-24 shrink-0">
        <Swiper
          onSwiper={(swiper) => setThumbsSwiper(swiper)}
          loop={images.length > 3}
          slidesPerView={4}
          spaceBetween={12}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className="w-full h-24 md:h-[480px]"
          breakpoints={{
            768: {
              direction: "vertical",
              slidesPerView: 4,
              spaceBetween: 12,
            },
          }}
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx} className="cursor-pointer">
              <div className="w-full h-20 md:h-24 rounded-xl border border-[#e8e8e4] bg-[#F7F7F4] p-1.5 flex items-center justify-center overflow-hidden hover:border-[#FFCC4D] transition-all">
                <Image
                  src={img}
                  alt={`thumbnail-${idx}`}
                  width={100}
                  height={100}
                  className="w-full h-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Main Image Swiper */}
      <div className="flex-1 w-full bg-[#F7F7F4] rounded-2xl border border-[#e8e8e4] p-6 flex items-center justify-center overflow-hidden shadow-2xs">
        <Swiper
          loop={images.length > 1}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="w-full h-[320px] sm:h-[420px] md:h-[480px]"
        >
          {images.map((img, idx) => (
            <SwiperSlide
              key={idx}
              className="flex items-center justify-center h-full"
            >
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src={img}
                  alt={`product-detail-${idx}`}
                  width={600}
                  height={600}
                  priority={idx === 0}
                  className="max-w-full max-h-full object-contain mx-auto transition-transform duration-300 hover:scale-105"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

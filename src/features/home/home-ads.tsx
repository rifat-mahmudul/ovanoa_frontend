"use client";

import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";

const ads = [
  { id: 1, src: "/01.png" },
  { id: 2, src: "/02.png" },
  { id: 3, src: "/03.png" },
];

const HomeAds = () => {
  return (
    <div className="w-full">
      {/* Mobile View */}
      <div className="block md:hidden">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
          className="rounded-2xl overflow-hidden"
        >
          {ads.map((ad) => (
            <SwiperSlide key={ad.id}>
              <div className="relative w-full pb-[75%]">
                <Image
                  src={ad.src}
                  alt="ad"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Desktop View */}
      <div className="hidden md:grid grid-cols-3 gap-5">
        {ads.map((ad) => (
          <div key={ad.id} className="relative overflow-hidden rounded-2xl">
            <div className="pb-[75%]">
              <Image src={ad.src} alt="ad" fill className="object-cover" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeAds;

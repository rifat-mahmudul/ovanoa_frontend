"use client";

import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, BannerData } from "@/types";
import "swiper/css";

const HomeAds = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["banners"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<BannerData>>("/banners");
      return res.data.data;
    },
  });

  const ads = data?.middleSectionBanners || [];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="pb-[65%] rounded-2xl bg-blue-100/60 animate-pulse" />
        ))}
      </div>
    );
  }

  if (ads.length === 0) return null;

  return (
    <div className="w-full">
      <div className="block md:hidden">
        <Swiper
          spaceBetween={0}
          slidesPerView={1}
          loop={ads.length > 1}
          autoplay={{ delay: 2500, disableOnInteraction: false }}
          modules={[Autoplay]}
          className="rounded-2xl overflow-hidden"
        >
          {ads.map((src, idx) => (
            <SwiperSlide key={`${src}-${idx}`}>
              <div className="relative w-full pb-[65%]">
                <Image src={src} alt="Promotion" fill className="object-cover" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="hidden md:grid grid-cols-3 gap-5">
        {ads.slice(0, 3).map((src, idx) => (
          <div key={`${src}-${idx}`} className="relative overflow-hidden rounded-2xl bg-gray-100">
            <div className="pb-[65%]">
              <Image src={src} alt="Promotion" fill className="object-cover" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeAds;

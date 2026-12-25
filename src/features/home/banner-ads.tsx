"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, BannerData } from "@/types";

function BannerSlot({ src, alt, priority }: { src?: string; alt: string; priority?: boolean }) {
  if (!src) {
    return (
      <div className="w-full h-full rounded-xl bg-gradient-to-br from-blue-100 to-sky-50 animate-pulse" />
    );
  }
  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl bg-gray-100">
      <Image src={src} alt={alt} fill className="object-cover" priority={priority} />
    </div>
  );
}

const BannerAds = () => {
  const { data } = useQuery({
    queryKey: ["banners"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<BannerData>>("/banners");
      return res.data.data;
    },
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:h-[480px]">
      <div className="w-full h-[220px] md:h-full">
        <BannerSlot src={data?.topLeftBanners?.[0]} alt="Featured Banner" priority />
      </div>

      <div className="grid grid-cols-2 gap-4 h-[220px] md:h-full">
        <div className="grid grid-rows-2 gap-4">
          <BannerSlot src={data?.topMiddleUpBanners?.[0]} alt="Promo Banner Top" />
          <BannerSlot src={data?.topMiddleDownBanners?.[0]} alt="Promo Banner Bottom" />
        </div>
        <BannerSlot src={data?.topRightBanners?.[0]} alt="Side Banner" />
      </div>
    </div>
  );
};

export default BannerAds;

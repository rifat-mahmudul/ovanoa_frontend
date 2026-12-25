"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, BannerData } from "@/types";

const SingleAds = () => {
  const { data } = useQuery({
    queryKey: ["banners"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<BannerData>>("/banners");
      return res.data.data;
    },
  });

  const bannerImg = data?.lowerSectionBanners?.[0];

  return (
    <div className="space-y-8">
      {bannerImg && (
        <Link
          href="/products"
          className="block relative h-[260px] md:h-[380px] w-full overflow-hidden rounded-2xl bg-gray-100"
        >
          <Image src={bannerImg} alt="Special Offer Banner" fill className="object-cover" />
        </Link>
      )}

      <div className="rounded-2xl bg-gradient-to-r from-[#ede9fe] via-[#f3e8ff] to-[#e0e7ff] px-8 py-10 md:px-14 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Bulk Sourcing Made Simple
          </p>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            Buy Directly From Verified Suppliers
          </h3>
          <p className="text-sm text-gray-600 max-w-xl">
            Check minimum order quantities, explore shops, and chat with sellers to get your best price.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center justify-center px-7 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold text-sm shrink-0 transition-colors"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default SingleAds;

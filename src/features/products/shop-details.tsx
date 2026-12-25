"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  CheckCircle2,
  ChevronLeft,
  Image as ImageIcon,
  Info,
  Loader2,
  Store,
} from "lucide-react";
import { api } from "@/lib/axios";
import { formatDate, getDisplayName } from "@/lib/utils";
import type { ApiResponse, SellerSummary } from "@/types";
import ProductCard from "./product-card";

export default function ShopDetails() {
  const params = useParams<{ shopId: string }>();

  const { data: shop, isLoading, error } = useQuery({
    queryKey: ["public-shop", params.shopId],
    queryFn: async () => {
      const res = await api.get<ApiResponse<SellerSummary>>(
        `/seller/public/${params.shopId}`,
      );
      return res.data.data;
    },
    enabled: !!params.shopId,
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-12 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !shop) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center space-y-3">
        <h2 className="text-xl font-semibold text-gray-800">Shop not found</h2>
        <Link href="/" className="text-primary hover:underline text-sm">
          Return Home
        </Link>
      </div>
    );
  }

  const isVerified = shop.sellerStatus === "approved";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-primary"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Marketplace
        </Link>

        {isVerified ? (
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-semibold text-primary bg-[#DCEAFE] rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified Shop
          </span>
        ) : (
          <span className="inline-flex items-center px-3.5 py-1 text-xs font-semibold text-amber-700 bg-amber-100 rounded-full">
            Pending Verification
          </span>
        )}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E9EFF7]">
        <div className="relative w-full h-44 sm:h-60 bg-[#B9D5F1] rounded-xl overflow-hidden flex items-center justify-center">
          {shop.shopCoverPhoto ? (
            <Image
              src={shop.shopCoverPhoto}
              alt={shop.shopName}
              fill
              className="object-cover"
            />
          ) : (
            <ImageIcon className="w-16 h-16 text-white stroke-[1.4]" />
          )}
        </div>

        <div className="relative flex flex-col sm:flex-row sm:items-end gap-5 px-4 -mt-12 sm:-mt-14">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#96C2EC] border-4 border-white shadow-sm flex items-center justify-center overflow-hidden shrink-0">
            {shop.shopPhoto ? (
              <Image
                src={shop.shopPhoto}
                alt={shop.shopName}
                fill
                className="object-cover"
              />
            ) : (
              <Store className="w-10 h-10 text-white" />
            )}
          </div>

          <div className="pb-1">
            <h2 className="text-xl font-bold text-neutral-800">{shop.shopName}</h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              Joined {formatDate(shop.createdAt)}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E9EFF7]">
        <h3 className="text-sm font-semibold text-neutral-900 mb-3">About Shop</h3>
        <div className="w-full min-h-[120px] rounded-lg border border-[#D5E3F5] bg-[#f3f9ff] p-4 text-sm text-neutral-600 leading-relaxed whitespace-pre-line">
          {shop.discription || "No shop description provided yet."}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E9EFF7]">
        <h3 className="text-sm font-semibold text-neutral-900 mb-3">About Seller</h3>
        <div className="w-full rounded-lg border border-[#D5E3F5] bg-[#f3f9ff] p-5 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
          <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-neutral-200 bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
            {shop.seller?.image ? (
              <Image
                src={shop.seller.image}
                alt={getDisplayName(shop.seller)}
                fill
                className="object-cover"
              />
            ) : (
              getDisplayName(shop.seller).charAt(0).toUpperCase()
            )}
          </div>

          <div className="space-y-2">
            <div>
              <p className="text-xs text-neutral-400">Shop Owner</p>
              <p className="text-sm font-semibold text-neutral-900">
                {getDisplayName(shop.seller)}
              </p>
            </div>
            <div>
              <p className="text-xs text-neutral-400">Email</p>
              <p className="text-sm font-medium text-neutral-800">
                {shop.seller?.email || "-"}
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto md:min-w-[280px] space-y-1">
            <p className="text-xs text-neutral-400">Location</p>
            <div className="w-full flex items-center gap-2 px-3.5 py-2.5 bg-[#E4F0FC] border border-[#CFE3F9] rounded-md text-xs text-neutral-700 font-medium">
              <Info className="w-4 h-4 text-primary shrink-0" />
              <span>
                {[shop.seller?.city, shop.seller?.country]
                  .filter(Boolean)
                  .join(", ") || "Location not specified"}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl sm:text-2xl font-semibold mb-5 text-gray-900">
          Shop Products ({shop.product?.length || 0})
        </h3>
        {shop.product && shop.product.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {shop.product.map((p) => (
              <ProductCard key={p.id} product={{ ...p, seller: shop }} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-10 text-center text-sm text-gray-500 border">
            This shop hasn&apos;t published any approved products yet.
          </div>
        )}
      </div>
    </div>
  );
}

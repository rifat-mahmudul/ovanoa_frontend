"use client";

import React from "react";
import { Heart, CheckCircle2, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { Product } from "@/types";
import {
  formatCurrency,
  getDiscountPercent,
  getYearsActive,
} from "@/lib/utils";
import { api, getErrorMessage } from "@/lib/axios";
import { useAuth } from "@/providers/auth-provider";

interface ProductCardProps {
  product?: Product;
  isWishlisted?: boolean;
}

const ProductCard = ({ product, isWishlisted = false }: ProductCardProps) => {
  const { isAuthenticated, openAuthModal } = useAuth();
  const queryClient = useQueryClient();

  const toggleWishlist = useMutation({
    mutationFn: (productId: string) => api.post(`/wishlist/${productId}`),
    onSuccess: (res) => {
      toast.success(res.data?.message || "Wishlist updated");
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product) return;
    if (!isAuthenticated) {
      openAuthModal("signin");
      return;
    }
    toggleWishlist.mutate(product.id);
  };

  if (!product) {
    return (
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-[#f0f7ff] p-6 flex justify-center items-center h-36 md:h-44 animate-pulse" />
        <div className="p-3 sm:p-4 space-y-2">
          <div className="h-4 w-20 bg-blue-50 rounded-full" />
          <div className="h-4 w-full bg-gray-100 rounded" />
          <div className="h-5 w-16 bg-blue-50 rounded" />
        </div>
      </div>
    );
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const isVerified = product.seller?.sellerStatus === "approved";
  const sellerCountry = product.seller?.seller?.country || "Global";
  const tenure = getYearsActive(product.seller?.createdAt);
  const imgSrc = product.thumbnail || product.pictures?.[0];

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        <div className="relative bg-[#f0f7ff] h-36 sm:h-40 md:h-44 overflow-hidden flex items-center justify-center">
          <button
            type="button"
            onClick={handleHeartClick}
            aria-label="Toggle wishlist"
            className="absolute top-2.5 right-2.5 z-10 bg-white/90 p-1.5 sm:p-2 rounded-full hover:bg-white shadow-sm cursor-pointer transition-colors"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted
                  ? "fill-red-500 text-red-500"
                  : "text-primary/60 hover:text-red-500"
              }`}
            />
          </button>
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 50vw, 20vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-50 to-sky-100 flex items-center justify-center text-xs font-medium text-primary/60">
              No Image
            </div>
          )}
        </div>

        <div className="p-3 sm:p-4 space-y-1.5 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            {isVerified ? (
              <span className="inline-flex items-center gap-1 bg-[#e1effe] text-primary px-2 py-0.5 rounded-full text-[11px] font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                Verified
              </span>
            ) : (
              <span className="inline-flex items-center bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-[11px] font-medium">
                Supplier
              </span>
            )}
            <span className="text-[11px] text-gray-400 truncate">
              {tenure} · {sellerCountry}
            </span>
          </div>

          <h2 className="text-xs sm:text-sm font-medium leading-snug text-gray-900 line-clamp-2 min-h-[2.25rem]">
            {product.title}
          </h2>

          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-base sm:text-lg font-bold text-primary">
              {formatCurrency(product.price)}
            </span>
            {discount && (
              <span className="bg-[#e1effe] text-primary text-[11px] font-bold px-1.5 py-0.5 rounded-md">
                -{discount}%
              </span>
            )}
          </div>

          {product.originalPrice && product.originalPrice > product.price && (
            <div className="text-gray-400 text-xs line-through">
              {formatCurrency(product.originalPrice)}
            </div>
          )}

          <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 mt-auto border-t border-gray-50">
            <span className="font-medium text-gray-700">
              MOQ: {product.minimalQuantity ?? 1} {product.unit?.replace("Per ", "") || "Box"}
            </span>
            <span className="inline-flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {product.viewsCount ?? 0}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

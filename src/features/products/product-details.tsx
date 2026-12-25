"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  Heart,
  MessageCircle,
  Share2,
  Store,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";
import { formatCurrency } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import type { ApiResponse, Product } from "@/types";
import ProductGallery, { type MediaItem } from "./product-gallery";

const ProductDetails = () => {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { isAuthenticated, user, openAuthModal } = useAuth();
  const [selectedColor, setSelectedColor] = useState(0);

  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", params.id],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product>>(`/product/${params.id}`);
      return res.data.data;
    },
    enabled: !!params.id,
  });

  const mediaItems = useMemo<MediaItem[]>(() => {
    if (!product) return [];
    const items: MediaItem[] = [];
    const images = [
      ...(product.thumbnail ? [product.thumbnail] : []),
      ...(product.pictures || []),
    ];
    Array.from(new Set(images)).forEach((src, i) =>
      items.push({ id: `img-${i}`, type: "image", src, alt: product.title }),
    );
    (product.videos || []).forEach((src, i) =>
      items.push({ id: `vid-${i}`, type: "video", src, alt: `${product.title} video` }),
    );
    return items;
  }, [product]);

  const startChat = useMutation({
    mutationFn: () =>
      api.post("/chat/conversations", {
        targetUserId: product?.seller?.sellerId,
        productId: product?.id,
      }),
    onSuccess: (res) => {
      const convId = res.data?.data?.id;
      router.push(convId ? `/messages?conversationId=${convId}` : "/messages");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const toggleWishlist = useMutation({
    mutationFn: () => api.post(`/wishlist/${product?.id}`),
    onSuccess: (res) => {
      toast.success(res.data?.message || "Wishlist updated");
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const handleChatClick = () => {
    if (!isAuthenticated) {
      openAuthModal("signin");
      return;
    }
    if (!product?.seller?.sellerId) {
      toast.error("Seller contact information unavailable");
      return;
    }
    if (user?.id === product.seller.sellerId) {
      toast.info("This is your own product");
      return;
    }
    startChat.mutate();
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Product link copied!");
    } catch {
      toast.error("Could not copy link");
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white p-12 rounded-xl flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-white p-12 rounded-xl text-center space-y-3">
        <h2 className="text-xl font-semibold text-gray-800">Product not found</h2>
        <p className="text-sm text-gray-500">
          This product may have been removed or is not yet approved.
        </p>
        <Link href="/products" className="inline-block text-primary hover:underline text-sm font-medium">
          Browse all products
        </Link>
      </div>
    );
  }

  const isVerified = product.seller?.sellerStatus === "approved";

  return (
    <div className="space-y-4">
      <nav className="flex items-center gap-1.5 text-sm text-gray-500">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="w-4 h-4" />
        <Link href="/products" className="hover:text-primary">All Categories</Link>
        {product.category && (
          <>
            <ChevronRight className="w-4 h-4" />
            <Link
              href={`/products?categoryId=${product.category.id}`}
              className="hover:text-primary"
            >
              {product.category.title}
            </Link>
          </>
        )}
      </nav>

      <div className="bg-white p-5 sm:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-col lg:flex-row w-full gap-8">
          <div className="flex-1 min-w-0">
            <ProductGallery items={mediaItems} />
          </div>

          <div className="lg:w-[38%] space-y-5">
            <div>
              {isVerified && (
                <div className="inline-flex items-center gap-1.5 bg-[#e1effe] text-primary px-3 py-1 rounded-full mb-3">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-xs font-bold">Verified Supplier</span>
                </div>
              )}

              <div className="flex justify-between items-start gap-3">
                <h1 className="text-xl sm:text-2xl font-bold leading-snug text-gray-900">
                  {product.title}
                </h1>
                <div className="flex gap-2 shrink-0 pt-1">
                  <button
                    type="button"
                    onClick={handleShare}
                    className="p-2 rounded-full hover:bg-gray-100 text-gray-600 cursor-pointer"
                    title="Share"
                  >
                    <Share2 size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!isAuthenticated) return openAuthModal("signin");
                      toggleWishlist.mutate();
                    }}
                    className="p-2 rounded-full hover:bg-red-50 text-gray-600 hover:text-red-500 cursor-pointer"
                    title="Add to Wishlist"
                  >
                    <Heart size={20} />
                  </button>
                </div>
              </div>
            </div>

            {product.shortDescription && (
              <p className="text-gray-500 text-sm leading-relaxed">
                {product.shortDescription}
              </p>
            )}

            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-bold text-primary">
                {formatCurrency(product.price)}
              </span>
              <span className="text-gray-500 text-sm">
                {product.unit || "Per Box"}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-gray-400 line-through text-base">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="bg-blue-50 text-primary text-sm font-semibold px-3.5 py-2 rounded-lg">
                Minimum Quantity: {product.minimalQuantity ?? 1}{" "}
                {product.unit?.replace("Per ", "") || "Box"}
              </div>
              {product.quantityKg ? (
                <div className="bg-gray-100 text-gray-700 text-sm font-medium px-3.5 py-2 rounded-lg">
                  Pack Weight: {product.quantityKg} KG
                </div>
              ) : null}
            </div>

            {product.colors && product.colors.length > 0 && (
              <div>
                <p className="text-sm text-gray-600 mb-2">Available Variants</p>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color, i) => (
                    <button
                      key={color + i}
                      type="button"
                      onClick={() => setSelectedColor(i)}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-all ${
                        selectedColor === i
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-gray-200 text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.seller && (
              <Link
                href={`/product/${product.id}/shop-details/${product.seller.id}`}
                className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-primary/40 hover:bg-blue-50/40 transition-colors"
              >
                <div className="bg-blue-50 p-2.5 rounded-lg text-primary">
                  <Store size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {product.seller.shopName}
                  </p>
                  <p className="text-xs text-gray-500">
                    See Shop · {product.seller.seller?.country || "Global"}
                  </p>
                </div>
              </Link>
            )}

            {product.brand && (
              <div className="bg-blue-50 text-primary text-xs font-bold px-3 py-1.5 rounded-md w-fit">
                Brand: {product.brand}
              </div>
            )}

            <Button
              onClick={handleChatClick}
              disabled={startChat.isPending}
              className="w-full font-semibold h-[52px] text-base rounded-xl flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle size={20} />
              <span>
                {startChat.isPending ? "Opening chat..." : "Chat with Seller"}
              </span>
            </Button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100">
          <h2 className="font-semibold text-lg text-gray-900 mb-3">
            Description
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
            {product.description || "No detailed description provided by the seller."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

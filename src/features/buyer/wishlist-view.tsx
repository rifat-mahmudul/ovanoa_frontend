"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";
import { formatCurrency } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import type { ApiResponse, WishlistItem } from "@/types";
import OtherRecommendations from "@/features/products/other-recommendations";

export function WishlistView() {
  const { isAuthenticated, openAuthModal } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["wishlist"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<WishlistItem[]>>("/wishlist");
      return res.data.data || [];
    },
    enabled: isAuthenticated,
  });

  const deleteSelected = useMutation({
    mutationFn: (productIds?: string[]) =>
      api.delete("/wishlist", { data: { productIds } }),
    onSuccess: () => {
      toast.success("Wishlist updated");
      setSelectedIds([]);
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const startChat = useMutation({
    mutationFn: ({ targetUserId, productId }: { targetUserId: string; productId: string }) =>
      api.post("/chat/conversations", { targetUserId, productId }),
    onSuccess: (res) => {
      const convId = res.data?.data?.id;
      router.push(convId ? `/messages?conversationId=${convId}` : "/messages");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  if (!isAuthenticated) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center space-y-4 border">
        <h2 className="text-xl font-semibold text-gray-900">Sign in to view your wishlist</h2>
        <Button onClick={() => openAuthModal("signin")} className="cursor-pointer">
          Sign In
        </Button>
      </div>
    );
  }

  const allSelected =
    items.length > 0 && selectedIds.length === items.length;

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b flex items-center justify-between gap-4">
          <label className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={(e) =>
                setSelectedIds(
                  e.target.checked ? items.map((i) => i.productId) : [],
                )
              }
              className="w-4 h-4 accent-primary"
            />
            <span>Select all items ({items.length})</span>
          </label>
          {items.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                deleteSelected.mutate(
                  selectedIds.length > 0 ? selectedIds : undefined,
                )
              }
              className="text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              {selectedIds.length > 0 ? "Delete selected" : "Delete all"}
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="py-16 text-center space-y-3 text-gray-500">
            <p className="text-sm">Your wishlist is empty.</p>
            <Link href="/products" className="text-primary hover:underline text-sm font-medium">
              Explore products
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((item) => {
              const p = item.product;
              const checked = selectedIds.includes(item.productId);
              return (
                <div
                  key={item.id}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setSelectedIds((prev) =>
                          e.target.checked
                            ? [...prev, item.productId]
                            : prev.filter((id) => id !== item.productId),
                        )
                      }
                      className="w-4 h-4 accent-primary shrink-0"
                    />
                    <Link
                      href={`/product/${p.id}`}
                      className="relative h-16 w-16 rounded-xl overflow-hidden bg-blue-50 shrink-0 flex items-center justify-center text-xs font-bold text-primary/60"
                    >
                      {p.thumbnail || p.pictures?.[0] ? (
                        <Image
                          src={p.thumbnail || p.pictures?.[0]}
                          alt={p.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        p.title.charAt(0).toUpperCase()
                      )}
                    </Link>
                    <div className="min-w-0">
                      {p.seller?.sellerStatus === "approved" && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary bg-blue-50 px-2 py-0.5 rounded-full mb-1">
                          <CheckCircle2 className="w-3 h-3" /> Verified
                        </span>
                      )}
                      <Link
                        href={`/product/${p.id}`}
                        className="block text-sm font-semibold text-gray-900 hover:text-primary truncate"
                      >
                        {p.title}
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <div className="text-right">
                      <p className="font-bold text-primary text-base">
                        {formatCurrency(p.price)}
                      </p>
                      <p className="text-xs text-gray-400">
                        MOQ: {p.minimalQuantity ?? 1}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => {
                        if (!p.seller?.sellerId) return;
                        startChat.mutate({
                          targetUserId: p.seller.sellerId,
                          productId: p.id,
                        });
                      }}
                      className="cursor-pointer flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Chat
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <OtherRecommendations />
    </div>
  );
}

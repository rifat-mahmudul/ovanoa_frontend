"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Loader2, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/axios";
import type { ApiResponse, Category, Product } from "@/types";
import ProductCard from "@/features/products/product-card";

function ProductsListingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const searchTerm = searchParams.get("searchTerm") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const bestDeals = searchParams.get("bestDeals") === "true";
  const sortBy = searchParams.get("sortBy") || "createdAt";
  const sortOrder = searchParams.get("sortOrder") || "desc";
  const [page, setPage] = useState(1);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Category[]>>("/category?limit=50");
      return res.data.data || [];
    },
  });

  const { data, isLoading } = useQuery({
    queryKey: [
      "products",
      { searchTerm, categoryId, bestDeals, sortBy, sortOrder, page },
    ],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (searchTerm) params.set("searchTerm", searchTerm);
      if (categoryId) params.set("categoryId", categoryId);
      if (bestDeals) params.set("bestDeals", "true");
      params.set("sortBy", sortBy);
      params.set("sortOrder", sortOrder);
      params.set("page", String(page));
      params.set("limit", "20");
      const res = await api.get<ApiResponse<Product[]>>(
        `/product?${params.toString()}`,
      );
      return res.data;
    },
  });

  const products = data?.data || [];
  const total = data?.meta?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / 20));

  const updateFilter = (updates: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    setPage(1);
    router.push(`/products?${next.toString()}`);
  };

  return (
    <div className="container mt-6 space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {bestDeals
              ? "Today's Best Deals"
              : searchTerm
                ? `Search results for "${searchTerm}"`
                : categoryId
                  ? categories.find((c) => c.id === categoryId)?.title ||
                    "Category Products"
                  : "All Wholesale Products"}
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">{total} products found</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />
          <select
            value={categoryId}
            onChange={(e) =>
              updateFilter({ categoryId: e.target.value || null })
            }
            className="h-9 px-3 rounded-lg border border-gray-200 text-sm bg-white"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>

          <select
            value={`${sortBy}:${sortOrder}`}
            onChange={(e) => {
              const [sb, so] = e.target.value.split(":");
              updateFilter({ sortBy: sb, sortOrder: so });
            }}
            className="h-9 px-3 rounded-lg border border-gray-200 text-sm bg-white"
          >
            <option value="createdAt:desc">Newest First</option>
            <option value="price:asc">Price: Low to High</option>
            <option value="price:desc">Price: High to Low</option>
            <option value="viewsCount:desc">Most Viewed</option>
          </select>

          {(searchTerm || categoryId || bestDeals) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/products")}
              className="text-primary cursor-pointer"
            >
              Reset
            </Button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : products.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center border text-gray-500">
          No matching products found. Try adjusting your filters.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-4">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      <ProductsListingContent />
    </Suspense>
  );
}

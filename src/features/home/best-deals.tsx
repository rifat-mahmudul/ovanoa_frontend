"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, Product } from "@/types";
import ProductCard from "@/features/products/product-card";

const BestDeals = () => {
  const { data: products = [] } = useQuery({
    queryKey: ["products", "best-deals"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>(
        "/product?bestDeals=true&limit=5",
      );
      if (res.data.data && res.data.data.length > 0) return res.data.data;
      const fallback = await api.get<ApiResponse<Product[]>>("/product?limit=5");
      return fallback.data.data || [];
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Today&apos;s Best Deals For You
        </h3>
        <Link
          href="/products?bestDeals=true"
          className="text-sm font-medium text-primary hover:underline flex items-center gap-0.5"
        >
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center text-sm text-gray-500 border">
          Approved products will appear here automatically.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BestDeals;

"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, Product } from "@/types";
import ProductCard from "../products/product-card";

const BestPrice = () => {
  const { data: products = [] } = useQuery({
    queryKey: ["products", "best-price"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>(
        "/product?sortBy=price&sortOrder=asc&limit=15",
      );
      return res.data.data || [];
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Best Prices For You
        </h3>
        <Link
          href="/products?sortBy=price&sortOrder=asc"
          className="text-sm font-medium text-primary hover:underline flex items-center gap-0.5"
        >
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center text-sm text-gray-500 border">
          More wholesale deals will appear here once sellers publish products.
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

export default BestPrice;

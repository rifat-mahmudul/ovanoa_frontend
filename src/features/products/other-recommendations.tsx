"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { api } from "@/lib/axios";
import type { ApiResponse, Product } from "@/types";
import ProductCard from "./product-card";

const OtherRecommendations = () => {
  const params = useParams<{ id?: string }>();

  const { data, isLoading } = useQuery({
    queryKey: ["products", "recommendations"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>("/product?limit=10");
      return res.data.data || [];
    },
  });

  const products = (data || []).filter((p) => p.id !== params?.id);

  if (isLoading) {
    return (
      <div className="py-8 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (products.length === 0) return null;

  return (
    <div className="pt-4">
      <h3 className="text-xl sm:text-2xl font-semibold mb-5 text-gray-900">
        Other recommendations for you
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {products.slice(0, 10).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default OtherRecommendations;

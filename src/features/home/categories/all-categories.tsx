"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, LayoutGrid, Loader2 } from "lucide-react";
import { api } from "@/lib/axios";
import { formatCurrency } from "@/lib/utils";
import type { ApiResponse, Category, Product } from "@/types";

interface AllCategoriesProps {
  categories: Category[];
  onClose?: () => void;
}

const AllCategories = ({ categories, onClose }: AllCategoriesProps) => {
  const [activeId, setActiveId] = useState<string>("all");

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["mega-menu-products", activeId],
    queryFn: async () => {
      const url =
        activeId === "all"
          ? "/product?limit=12"
          : `/product?categoryId=${activeId}&limit=12`;
      const res = await api.get<ApiResponse<Product[]>>(url);
      return res.data.data || [];
    },
  });

  const activeCategory = categories.find((c) => c.id === activeId);

  if (categories.length === 0) {
    return (
      <div className="p-10 text-center text-sm text-gray-500">
        No categories available yet.
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row w-full bg-white min-h-[420px] max-h-[75vh]">
      {/* Category Sidebar (horizontal scrollable chips on mobile, vertical list on desktop) */}
      <aside className="w-full md:w-[250px] lg:w-[270px] border-b md:border-b-0 md:border-r border-slate-100 bg-slate-50/80 py-2.5 md:py-3 px-2.5 md:px-0 flex md:flex-col gap-1.5 md:gap-0 overflow-x-auto md:overflow-y-auto shrink-0">
        <button
          type="button"
          onClick={() => setActiveId("all")}
          onMouseEnter={() => setActiveId("all")}
          className={`flex items-center gap-2.5 px-4 py-2.5 md:py-3 text-left text-sm whitespace-nowrap cursor-pointer rounded-xl md:rounded-none md:border-l-4 transition-all shrink-0 ${
            activeId === "all"
              ? "bg-primary text-white md:bg-primary/10 md:text-primary md:border-primary font-semibold"
              : "text-slate-600 md:border-transparent hover:bg-white md:hover:bg-slate-100"
          }`}
        >
          <LayoutGrid size={16} className="shrink-0" />
          <span>All Categories</span>
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveId(cat.id)}
            onMouseEnter={() => setActiveId(cat.id)}
            className={`flex items-center gap-2.5 px-4 py-2.5 md:py-3 text-left text-sm whitespace-nowrap cursor-pointer rounded-xl md:rounded-none md:border-l-4 transition-all shrink-0 ${
              activeId === cat.id
                ? "bg-primary text-white md:bg-primary/10 md:text-primary md:border-primary font-semibold"
                : "text-slate-600 md:border-transparent hover:bg-white md:hover:bg-slate-100"
            }`}
          >
            {cat.image && (
              <span className="relative h-6 w-6 rounded-full overflow-hidden shrink-0 hidden md:block border border-slate-200">
                <Image src={cat.image} alt={cat.title} fill className="object-cover" />
              </span>
            )}
            <span className="truncate">{cat.title}</span>
          </button>
        ))}
      </aside>

      {/* Right Panel: Large Product Grid */}
      <main className="flex-1 p-4 sm:p-6 overflow-y-auto flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              {activeId === "all"
                ? "Popular Wholesale Products"
                : activeCategory?.title || "Category Products"}
            </h3>
            <p className="text-xs text-slate-500">
              Showing {products.length} {products.length === 1 ? "product" : "products"}
            </p>
          </div>

          <Link
            href={activeId === "all" ? "/products" : `/products?categoryId=${activeId}`}
            onClick={onClose}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-primary hover:underline shrink-0"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="flex-1 flex items-center justify-center py-16">
            <Loader2 className="w-7 h-7 animate-spin text-primary" />
          </div>
        ) : products.length === 0 ? (
          <div className="flex-1 flex items-center justify-center py-16 text-sm text-slate-400">
            No products in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5 sm:gap-4">
            {products.map((product) => {
              const thumb = product.thumbnail || product.pictures?.[0];
              return (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  onClick={onClose}
                  className="group flex flex-col bg-white rounded-xl border border-slate-100 hover:border-primary/40 hover:shadow-md overflow-hidden transition-all"
                >
                  <div className="relative aspect-square w-full bg-blue-50 overflow-hidden flex items-center justify-center">
                    {thumb ? (
                      <Image
                        src={thumb}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 45vw, 180px"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-lg font-bold text-primary/50">
                        {product.title.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="p-2.5 space-y-1">
                    <p className="text-xs font-medium text-slate-800 line-clamp-2 leading-snug min-h-[2rem]">
                      {product.title}
                    </p>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-primary">
                        {formatCurrency(product.price)}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        MOQ {product.minimalQuantity ?? 1}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default AllCategories;

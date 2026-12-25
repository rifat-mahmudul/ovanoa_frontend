"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, Category } from "@/types";

const BrowseCategory = () => {
  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Category[]>>("/category?limit=14");
      return res.data.data || [];
    },
  });

  const categories = data || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
          Browse by Category
        </h3>
        <Link
          href="/products"
          className="text-sm font-medium text-primary hover:underline flex items-center gap-0.5"
        >
          View All <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {categories.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500 border">
          Categories added by admin will appear here automatically.
        </div>
      ) : (
        <>
          <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/products?categoryId=${category.id}`}
                className="group hover:-translate-y-0.5 duration-200 transition-all text-center"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <span className="text-lg font-bold text-primary/60">
                      {category.title.charAt(0)}
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-xs lg:text-sm font-medium text-gray-800 line-clamp-1">
                  {category.title}
                </h4>
              </Link>
            ))}
          </div>

          <div className="md:hidden">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={12}
              slidesPerView={2.8}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
            >
              {categories.map((category) => (
                <SwiperSlide key={category.id}>
                  <Link
                    href={`/products?categoryId=${category.id}`}
                    className="block text-center"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white border border-gray-100 flex items-center justify-center">
                      {category.image ? (
                        <Image
                          src={category.image}
                          alt={category.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <span className="text-base font-bold text-primary/60">
                          {category.title.charAt(0)}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1.5 text-xs font-medium line-clamp-1">
                      {category.title}
                    </h4>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </>
      )}
    </div>
  );
};

export default BrowseCategory;

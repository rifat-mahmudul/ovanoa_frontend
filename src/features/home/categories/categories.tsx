"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ChevronDown, Gift } from "lucide-react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { ApiResponse, Category } from "@/types";
import AllCategories from "./all-categories";

const Categories = () => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Category[]>>("/category?limit=20");
      return res.data.data || [];
    },
  });

  const handleOpen = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsOpen(true);
  };

  const handleScheduleClose = () => {
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      onMouseLeave={handleScheduleClose}
      className="relative flex items-center justify-between gap-4"
    >
      <div className="flex items-center gap-6 lg:gap-8 min-w-0">
        <button
          type="button"
          onMouseEnter={handleOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`flex items-center gap-2 px-3 py-2 -ml-3 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            isOpen
              ? "bg-primary/10 text-primary"
              : "text-[#1A1A1A] hover:text-primary hover:bg-slate-100"
          }`}
        >
          <Menu size={20} />
          <span className="text-sm sm:text-base">All Categories</span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          />
        </button>

        <div className="hidden lg:flex items-center gap-6 overflow-x-auto">
          {categories.slice(0, 6).map((cat) => (
            <Link
              key={cat.id}
              href={`/products?categoryId=${cat.id}`}
              className="text-[#555555] hover:text-primary transition-colors text-sm font-medium whitespace-nowrap"
            >
              {cat.title}
            </Link>
          ))}
        </div>
      </div>

      <Link
        href="/products?bestDeals=true"
        className="flex items-center gap-1.5 text-primary font-semibold hover:opacity-80 whitespace-nowrap shrink-0 text-sm"
      >
        <Gift size={18} />
        <span>Best Deals</span>
      </Link>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            onMouseEnter={handleOpen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute top-[calc(100%+4px)] left-0 right-0 w-full bg-white border border-slate-200 shadow-2xl z-40 rounded-2xl overflow-hidden"
          >
            <AllCategories
              categories={categories}
              onClose={() => setIsOpen(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Categories;

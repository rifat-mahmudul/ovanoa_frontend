"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Search, X } from "lucide-react";
import { api } from "@/lib/axios";
import { formatCurrency } from "@/lib/utils";
import type { ApiResponse, Product } from "@/types";

const Searchbar = () => {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced live search
  useEffect(() => {
    const q = term.trim();
    if (!q) {
      setResults([]);
      setTotal(0);
      setLoading(false);
      setActiveIndex(-1);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setOpen(true);

    const timer = setTimeout(async () => {
      try {
        const res = await api.get<ApiResponse<Product[]>>(
          `/product?searchTerm=${encodeURIComponent(q)}&limit=6`,
        );
        if (cancelled) return;
        setResults(res.data.data || []);
        setTotal(res.data.meta?.total || 0);
        setActiveIndex(-1);
      } catch {
        if (!cancelled) {
          setResults([]);
          setTotal(0);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 200);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [term]);

  const goToAllResults = () => {
    const q = term.trim();
    setOpen(false);
    if (q) {
      router.push(`/products?searchTerm=${encodeURIComponent(q)}`);
    } else {
      router.push("/products");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeIndex >= 0 && results[activeIndex]) {
      setOpen(false);
      router.push(`/product/${results[activeIndex].id}`);
      return;
    }
    goToAllResults();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && e.key === "ArrowDown" && results.length > 0) {
      setOpen(true);
      setActiveIndex(0);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length === 0 ? -1 : (prev + 1) % results.length,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length === 0
          ? -1
          : (prev - 1 + results.length) % results.length,
      );
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const showDropdown = open && term.trim().length > 0;

  return (
    <div ref={wrapperRef} className="relative w-full lg:w-[460px]">
      <form
        onSubmit={handleSubmit}
        className="flex items-center w-full h-[46px] rounded-full bg-[#ebf5ff] border border-primary/80 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 pl-5 pr-1.5 transition-all"
      >
        <input
          type="text"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          onFocus={() => {
            if (term.trim()) setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search for product or brand"
          aria-label="Search products"
          className="flex-1 min-w-0 bg-transparent text-sm text-gray-800 placeholder:text-gray-500/80 focus:outline-none"
        />

        {term && (
          <button
            type="button"
            onClick={() => {
              setTerm("");
              setResults([]);
              setOpen(false);
            }}
            aria-label="Clear search"
            className="p-1.5 mr-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-white/70 cursor-pointer transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <button
          type="submit"
          aria-label="Search"
          className="h-9 w-9 shrink-0 rounded-full bg-primary hover:bg-primary/90 text-white flex items-center justify-center cursor-pointer transition-colors shadow-sm"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
        </button>
      </form>

      {/* Instant Search Results Dropdown */}
      {showDropdown && (
        <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
          {loading && results.length === 0 ? (
            <div className="py-8 flex items-center justify-center gap-2 text-sm text-slate-500">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              Searching...
            </div>
          ) : results.length === 0 ? (
            <div className="py-8 px-4 text-center space-y-1">
              <p className="text-sm font-medium text-slate-700">
                No products found for &ldquo;{term.trim()}&rdquo;
              </p>
              <p className="text-xs text-slate-400">
                Try searching a different keyword or brand.
              </p>
            </div>
          ) : (
            <>
              <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Instant Results
                </span>
                <span className="text-[11px] text-slate-400">
                  {total} {total === 1 ? "match" : "matches"}
                </span>
              </div>

              <div className="max-h-[360px] overflow-y-auto divide-y divide-slate-100">
                {results.map((product, idx) => {
                  const thumb = product.thumbnail || product.pictures?.[0];
                  const active = idx === activeIndex;
                  return (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={`flex items-center gap-3 px-4 py-3 transition-colors ${
                        active ? "bg-blue-50/80" : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="relative h-12 w-12 rounded-xl overflow-hidden bg-blue-50 shrink-0 flex items-center justify-center text-xs font-bold text-primary/70 border border-slate-100">
                        {thumb ? (
                          <Image
                            src={thumb}
                            alt={product.title}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        ) : (
                          product.title.charAt(0).toUpperCase()
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {product.title}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                          <span className="font-bold text-primary">
                            {formatCurrency(product.price)}
                          </span>
                          <span className="text-slate-300">·</span>
                          <span>MOQ {product.minimalQuantity ?? 1}</span>
                          {product.category?.title && (
                            <>
                              <span className="text-slate-300">·</span>
                              <span className="truncate">
                                {product.category.title}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goToAllResults}
                className="w-full px-4 py-3 bg-slate-50 hover:bg-blue-50 border-t border-slate-100 text-xs font-semibold text-primary flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <span>
                  See all {total} results for &ldquo;{term.trim()}&rdquo;
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Searchbar;

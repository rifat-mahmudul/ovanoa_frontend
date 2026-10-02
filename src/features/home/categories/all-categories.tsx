/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Home,
  Trophy,
  Utensils,
  Sprout,
  Wind,
  Package,
  ChevronRight,
} from "lucide-react";
import Image from "next/image";

const CATEGORIES_DATA = [
  { id: "all", label: "All Categories", icon: <Star size={18} /> },
  { id: "home", label: "Home & Kitchen", icon: <Home size={18} /> },
  { id: "sports", label: "Sports & Field", icon: <Trophy size={18} /> },
  { id: "food", label: "Personal Food", icon: <Utensils size={18} /> },
  { id: "plants", label: "Plants", icon: <Sprout size={18} /> },
  { id: "shake", label: "Shake/Trim", icon: <Wind size={18} /> },
  { id: "bulk", label: "Bulk Trim", icon: <Package size={18} /> },
];

const AllCategories = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategorySelect = (catId: any) => {
    setActiveCategory(catId);
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row w-full bg-white max-h-[600px] lg:max-h-[700px]">
      {/* Desktop Sidebar - unchanged */}
      <aside className="hidden md:block w-[260px] border-r border-gray-100 bg-[#F8FAFC] py-2 shrink-0 overflow-y-auto scrollbar">
        {CATEGORIES_DATA.map((cat) => (
          <div
            key={cat.id}
            onMouseEnter={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-3 px-6 py-3 cursor-pointer transition-all border-l-4 ${
              activeCategory === cat.id
                ? "bg-primary/10 text-primary border-primary"
                : "text-gray-600 border-transparent hover:bg-gray-50"
            }`}
          >
            <span
              className={
                activeCategory === cat.id ? "text-primary" : "text-gray-400"
              }
            >
              {cat.icon}
            </span>
            <span className="text-[13px] font-medium">{cat.label}</span>
          </div>
        ))}
      </aside>

      {/* Mobile Category Selector */}
      <div className="md:hidden border-b border-gray-200 px-4 py-3">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-primary">
              {CATEGORIES_DATA.find((c) => c.id === activeCategory)?.icon}
            </span>
            <span className="font-medium text-gray-700">
              {CATEGORIES_DATA.find((c) => c.id === activeCategory)?.label}
            </span>
          </div>
          <ChevronRight
            size={18}
            className={`text-gray-400 transition-transform ${mobileMenuOpen ? "rotate-90" : ""}`}
          />
        </button>
      </div>

      {/* Mobile Category Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200">
          <div className="px-4 py-2">
            {CATEGORIES_DATA.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategorySelect(cat.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 my-1 rounded-lg transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary/10 text-primary"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span
                  className={
                    activeCategory === cat.id ? "text-primary" : "text-gray-400"
                  }
                >
                  {cat.icon}
                </span>
                <span className="text-sm font-medium">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto max-h-[70vh] scrollbar">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            <section className="mb-6 md:mb-10">
              {/* Mobile Title */}
              <div className="md:hidden mb-4">
                <h1 className="text-lg font-bold text-gray-800">
                  {activeCategory === "all"
                    ? "All Categories"
                    : CATEGORIES_DATA.find((c) => c.id === activeCategory)
                        ?.label}
                </h1>
                <p className="text-xs text-gray-500 mt-1">
                  Showing 28 products
                </p>
              </div>

              {/* Desktop Title - unchanged */}
              <h2 className="hidden md:block text-xl font-bold text-gray-800 mb-6">
                {activeCategory === "all"
                  ? "Categories for you"
                  : CATEGORIES_DATA.find((c) => c.id === activeCategory)?.label}
              </h2>

              {/* Mobile Products Grid */}
              <div className="md:hidden grid grid-cols-3 gap-3">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-full aspect-square bg-gray-100 rounded-lg flex items-center justify-center p-3">
                      <Image
                        src="/placeholder_product.png"
                        alt="Product"
                        width={120}
                        height={120}
                        className="object-contain mix-blend-multiply"
                      />
                    </div>
                    <p className="mt-2 text-xs font-medium text-gray-700 text-center line-clamp-2 px-1">
                      Product {i + 1}
                    </p>
                    <p className="text-xs text-gray-500">$29.99</p>
                  </div>
                ))}
              </div>

              {/* Desktop Products Grid - unchanged */}
              <div className="hidden md:grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                {[...Array(28)].map((_, i) => (
                  <ProductCard key={i} />
                ))}
              </div>

              {/* Mobile Load More Button */}
              <div className="md:hidden mt-6 text-center">
                <button className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors">
                  View All Products
                </button>
              </div>
            </section>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

// ProductCard - unchanged
const ProductCard = () => (
  <div className="flex flex-col items-center group cursor-pointer">
    <div className="w-full bg-gray-100 p-2 rounded-lg flex items-center justify-center border border-transparent group-hover:border-blue-100 group-hover:shadow-md transition-all">
      <Image
        src="/placeholder_product.png"
        alt="Product"
        width={1000}
        height={1000}
        className="object-cover mix-blend-multiply rounded-lg"
      />
    </div>
    <p className="mt-2 text-[11px] font-semibold text-gray-700 text-center">
      Product Name
    </p>
  </div>
);

export default AllCategories;

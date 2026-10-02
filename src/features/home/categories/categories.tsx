"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ChevronDown, Gift } from "lucide-react";
import Link from "next/link";
import AllCategories from "./all-categories";

const Categories = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Fashion", "Luxury Item", "Electronics", "Home & Garden"];

  return (
    <div>
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div
            className="h-full"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <button className="flex items-center gap-2 text-[#1A1A1A] font-semibold hover:text-primary transition-colors cursor-pointer ">
              <Menu size={20} />
              <span>All Categories</span>
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              />
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full left-0 w-full bg-white border border-gray-100 shadow-md z-50 rounded-b-xl overflow-hidden"
                >
                  <AllCategories />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link, index) => (
              <Link
                key={index}
                href="#"
                className="text-[#666666] hover:text-[#1A1A1A] transition-colors text-sm font-medium"
              >
                {link}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-[#007BFF] font-medium cursor-pointer hover:opacity-80">
          <Gift size={20} />
          <span className="hidden sm:inline">Best Deals</span>
        </div>
      </div>
    </div>
  );
};

export default Categories;

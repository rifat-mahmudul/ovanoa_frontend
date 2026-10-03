import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Heart,
  MessageCircle,
  Share2,
  Store,
} from "lucide-react";
import React from "react";
import ProductGallery from "./product-gallery";
import Link from "next/link";

const ProductDetails = () => {
  const colors = [
    "bg-gray-400",
    "bg-yellow-700",
    "bg-blue-400",
    "bg-yellow-500",
    "bg-teal-700",
  ];

  return (
    <div className="bg-white p-6 rounded-xl">
      <div className="flex flex-col lg:flex-row w-full gap-8">
        <div className="flex-1">
          <ProductGallery />
        </div>

        <div className="lg:w-[35%]">
          <div>
            {/* Verified Tag */}
            <div className="flex items-center gap-1 bg-[#e1effe] text-primary px-2 py-1 sm:px-3 sm:py-1.5 rounded-full w-fit mb-3">
              <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="text-xs sm:text-sm font-bold">Verified</span>
            </div>

            {/* Header Section */}
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-xl font-bold leading-tight pr-4">
                Hikvision DS-7116HGHI-K1 16 Channel HD 1080p Turbo HD DVR 2 Mega
                Pixel Supported
              </h1>
              <div className="flex gap-3 pt-1">
                <Share2 size={24} className="cursor-pointer" />
                <Heart size={24} className="cursor-pointer" />
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 mr-2">
                {"★★★★".split("").map((s, i) => (
                  <span key={i}>{s}</span>
                ))}
                <span className="text-gray-300">★</span>
              </div>
              <span className="text-gray-600 font-medium">
                4.5<span className="text-gray-400">/5</span>
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              This stylish tile is perfect for any space. Crafted from
              high-quality, durable materials, it offers both elegance and
              long-lasting performance.
            </p>

            {/* Price Section */}
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-2xl font-bold">$260</span>
              <span className="text-gray-500">Per Box</span>
            </div>

            {/* Minimum Quantity Tag */}
            <div className="bg-blue-50 text-primary text-sm font-semibold px-3 py-2 rounded-md w-fit mb-6">
              Minimum Quantity 5 Boxes
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <p className="text-gray-600 mb-3">Color Flora</p>
              <div className="flex gap-2">
                {colors.map((color, i) => (
                  <div
                    key={i}
                    className={`w-10 h-10 border-2 ${i === 0 ? "border-gray-400" : "border-gray-200"} rounded-sm p-0.5`}
                  >
                    <div className={`w-full h-full ${color} opacity-80`}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shop Link */}
            <Link href={`/product/qasdfadf2213afd3r53/shop-details/adfad32432asdf455`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-50 p-2 rounded-lg text-primary">
                  <Store size={20} />
                </div>
                <span className="text-gray-600 font-medium">See Shop</span>
              </div>
            </Link>

            {/* Brand Tag */}
            <div className="bg-blue-50 text-primary text-sm font-bold px-3 py-1 rounded-md w-fit mb-6">
              Brand: adidas
            </div>

            {/* CTA Button */}
            <Button className="w-full font-semibold h-[55px] text-lg">
              Chat with Buyer <MessageCircle size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* description */}
      <div className="mt-8">
        <h5 className="font-medium border-b border-black/50 pb-2">
          Description
        </h5>

        <div className="pt-2 text-sm text-black/60">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veniam unde
          exercitationem, ab nesciunt sunt perspiciatis quia culpa veritatis
          necessitatibus neque quasi beatae eveniet, natus consequatur magnam
          molestias maxime dolore, recusandae iste reiciendis laboriosam
          assumenda. Aliquam provident nemo, quos, illo alias facere fugit iusto
          doloremque, tenetur reiciendis obcaecati ex esse recusandae.
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

import React from "react";
import { Heart, CheckCircle2, Star, StarHalf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ProductCard = () => {
  return (
    <Link href={`/product/qasdfadf2213afd3r53`}>
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 overflow-hidden font-sans hover:shadow-xl transition-shadow duration-300">
        {/* Image Container */}
        <div className="relative bg-[#f0f7ff] p-4 sm:p-6 md:p-8 flex justify-center items-center h-32 sm:h-36 md:h-44">
          <button className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/80 p-1.5 sm:p-2 rounded-full hover:bg-white transition-colors">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#a5d8ff]" />
          </button>
          <Image
            src="/watch.png"
            alt="Product"
            width={1000}
            height={1000}
            className="h-full object-cover scale-90 sm:scale-100"
          />
        </div>

        {/* Content Container */}
        <div className="p-3 sm:p-4 md:p-5 space-y-1.5 sm:space-y-2">
          {/* Verified Badge */}
          <div className="flex items-center gap-1 bg-[#e1effe] text-primary px-2 py-1 sm:px-3 sm:py-1.5 rounded-full w-fit">
            <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm font-bold">Verified</span>
          </div>

          {/* Title */}
          <h2 className="text-xs sm:text-sm font-medium leading-tight text-gray-900 line-clamp-2">
            Playstation 4 Limited Edition (with games)
          </h2>

          {/* Pricing */}
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-bold text-primary">
              $4.22
            </span>
            <span className="bg-[#e1effe] text-primary text-xs font-bold px-1.5 py-0.5 rounded-md">
              -32%
            </span>
          </div>

          {/* Original Price */}
          <div className="text-gray-400 text-sm sm:text-base line-through">
            $6.50
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 sm:gap-2 pt-1">
            <div className="flex text-yellow-400">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              <StarHalf className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </div>
            <span className="text-gray-500 text-xs sm:text-sm font-medium">
              4.8
            </span>
            <span className="text-gray-400 text-xs sm:text-sm">(10)</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;

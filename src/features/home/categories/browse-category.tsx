"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import React from "react";

const categories = [
  { id: 1, name: "All T-Shirt", image: "/placeholder_product.png" },
  { id: 2, name: "Hoodies", image: "/placeholder_product.png" },
  { id: 3, name: "Polo Shirts", image: "/placeholder_product.png" },
  { id: 4, name: "Sweatshirts", image: "/placeholder_product.png" },
  { id: 5, name: "Jackets", image: "/placeholder_product.png" },
  { id: 6, name: "Tanks", image: "/placeholder_product.png" },
  { id: 7, name: "Accessories", image: "/placeholder_product.png" },
  { id: 8, name: "Sports Wear", image: "/placeholder_product.png" },
  { id: 9, name: "Casual", image: "/placeholder_product.png" },
  { id: 10, name: "Formal", image: "/placeholder_product.png" },
  { id: 11, name: "Summer", image: "/placeholder_product.png" },
  { id: 12, name: "Winter", image: "/placeholder_product.png" },
];

const BrowseCategory = () => {
  return (
    <div>
      <h3 className="text-2xl font-medium mb-5">Browse by Category</h3>

      {/* Desktop View */}
      <div className="hidden md:grid md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 gap-5">
        {categories.map((category) => (
          <div
            key={category.id}
            className="group hover:scale-105 duration-300 transition-all text-center"
          >
            <div className="aspect-square h-[150px] w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src={category.image}
                alt={category.name}
                width={1000}
                height={1000}
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <h4 className="mt-2 text-xs lg:text-sm">{category.name}</h4>
          </div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={12}
          slidesPerView={3}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          loop={true}
          breakpoints={{
            320: {
              slidesPerView: 2.5,
            },
            375: {
              slidesPerView: 3,
            },
            480: {
              slidesPerView: 3.5,
            },
            640: {
              slidesPerView: 4,
            },
          }}
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <div className="group hover:scale-105 duration-300 transition-all text-center">
                {/* Square Container */}
                <div className="aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
                  <Image
                    src={category.image}
                    alt={category.name}
                    width={100}
                    height={100}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h4 className="mt-1 text-xs sm:text-sm line-clamp-1">
                  {category.name}
                </h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default BrowseCategory;

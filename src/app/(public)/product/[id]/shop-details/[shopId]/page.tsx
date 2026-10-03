import ShopDetails from "@/features/products/shop-details";
import ShopProducts from "@/features/products/shop-products";
import React from "react";

const page = () => {
  return (
    <div className="container mt-5 space-y-5">
      <ShopDetails />
      <ShopProducts />
    </div>
  );
};

export default page;

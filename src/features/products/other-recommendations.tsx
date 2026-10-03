import React from "react";
import ProductCard from "./product-card";

const OtherRecommendations = () => {
  return (
    <div>
      <h3 className="text-2xl font-medium mb-5">
        Other recommendations for you
      </h3>

      <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </div>
  );
};

export default OtherRecommendations;

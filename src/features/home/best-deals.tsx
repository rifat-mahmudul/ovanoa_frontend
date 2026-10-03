import ProductCard from "@/features/products/product-card";

const BestDeals = () => {
  return (
    <div>
      <h3 className="text-2xl font-medium mb-5">Today&apos;s Best Deals For You</h3>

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

export default BestDeals;

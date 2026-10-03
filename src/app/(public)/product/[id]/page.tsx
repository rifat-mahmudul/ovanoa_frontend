import OtherRecommendations from "@/features/products/other-recommendations";
import ProductDetails from "@/features/products/product-details";


const page = () => {
  return (
    <div className="container mt-5 space-y-5">
      <ProductDetails />
      <OtherRecommendations />
    </div>
  );
};

export default page;

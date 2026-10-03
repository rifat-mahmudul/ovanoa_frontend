import BannerAds from "@/features/home/categories/banner-ads";
import Categories from "@/features/home/categories/categories";

export default function Home() {
  return (
    <div className="container mt-5 space-y-8">
      <Categories />
      <BannerAds />
    </div>
  );
}

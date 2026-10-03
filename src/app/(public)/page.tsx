import BannerAds from "@/features/home/banner-ads";
import BestDeals from "@/features/home/best-deals";
import BestPrice from "@/features/home/best-price";
import BrowseCategory from "@/features/home/categories/browse-category";
import Categories from "@/features/home/categories/categories";
import HomeAds from "@/features/home/home-ads";
import SingleAds from "@/features/home/single-ads";

export default function Home() {
  return (
    <div className="container mt-5 space-y-8">
      <Categories />
      <BannerAds />
      <BrowseCategory />
      <BestDeals />
      <HomeAds />
      <BestPrice />
      <SingleAds />
    </div>
  );
}

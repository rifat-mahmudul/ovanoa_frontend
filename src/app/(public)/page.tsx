import BannerAds from "@/features/home/categories/banner-ads";
import BrowseCategory from "@/features/home/categories/browse-category";
import Categories from "@/features/home/categories/categories";

export default function Home() {
  return (
    <div className="container mt-5 space-y-8">
      <Categories />
      <BannerAds />
      <BrowseCategory />
    </div>
  );
}

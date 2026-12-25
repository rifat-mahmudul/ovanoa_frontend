import { WishlistView } from "@/features/buyer/wishlist-view";

export default function WishlistPage() {
  return (
    <div className="container mt-6 space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
      <WishlistView />
    </div>
  );
}

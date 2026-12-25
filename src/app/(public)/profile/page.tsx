import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { ProfileView } from "@/features/buyer/profile-view";

export default function ProfilePage() {
  return (
    <div className="container mt-6 max-w-4xl">
      <Suspense
        fallback={
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        }
      >
        <ProfileView />
      </Suspense>
    </div>
  );
}

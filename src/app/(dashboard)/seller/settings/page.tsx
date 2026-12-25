import { ProfileView } from "@/features/buyer/profile-view";
import React, { Suspense } from "react";

export default function SellerSettingsPage() {
  return (
    <Suspense fallback={null}>
      <div className="w-full space-y-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage your seller profile, address, and password
          </p>
        </div>
        <ProfileView />
      </div>
    </Suspense>
  );
}

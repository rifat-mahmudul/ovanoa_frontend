"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  PackageCheck,
  Plus,
  Settings,
  ShieldAlert,
  Store,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/providers/auth-provider";
import { getDisplayName } from "@/lib/utils";
import { NotificationsBell } from "@/components/shared/notifications-bell";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { href: "/seller", label: "Dashboard", icon: LayoutDashboard },
  { href: "/seller/messages", label: "Messages", icon: MessageCircle },
  { href: "/seller/my-shop", label: "My Shop", icon: Store },
  { href: "/seller/active-products", label: "Active Products", icon: PackageCheck },
  { href: "/seller/pending-products", label: "Pending Products", icon: Clock },
  { href: "/seller/add-product", label: "Add Product", icon: Plus },
  { href: "/seller/settings", label: "Settings", icon: Settings },
];

const SIDEBAR_STYLE: React.CSSProperties = {
  background: "linear-gradient(180deg, #072f56 0%, #0b467e 52%, #115da6 100%)",
};

function SidebarContent({
  pathname,
  user,
  sellerShortId,
  onCopyId,
  onNavigate,
  onLogout,
  onCloseMobile,
}: {
  pathname: string;
  user: NonNullable<ReturnType<typeof useAuth>["user"]>;
  sellerShortId: string;
  onCopyId: () => void;
  onNavigate: () => void;
  onLogout: () => void;
  onCloseMobile?: () => void;
}) {
  return (
    <div className="flex flex-col h-full text-white">
      <div className="h-16 px-5 border-b border-white/15 flex items-center justify-between shrink-0">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="h-8 w-8 rounded-lg bg-white text-[#0b467e] font-black text-lg flex items-center justify-center shadow-sm">
            O
          </span>
          <span className="text-xl font-bold tracking-tight text-white">
            Ovanoa
          </span>
        </Link>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="px-4 py-5 border-b border-white/15 shrink-0">
        <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
          <div className="relative h-11 w-11 rounded-full bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden text-sm font-bold shrink-0">
            {user.seller?.shopPhoto ? (
              <Image
                src={user.seller.shopPhoto}
                alt={user.seller.shopName}
                fill
                className="object-cover"
              />
            ) : (
              (user.seller?.shopName || getDisplayName(user))
                .charAt(0)
                .toUpperCase()
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-sm truncate flex items-center gap-1">
              <span className="truncate">{user.seller?.shopName || "My Shop"}</span>
              {user.seller?.sellerStatus === "approved" && (
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-300 shrink-0" />
              )}
            </p>
            <button
              type="button"
              onClick={onCopyId}
              className="text-[11px] text-blue-200 hover:text-white inline-flex items-center gap-1 mt-0.5 cursor-pointer"
            >
              <span>ID: {sellerShortId}</span>
              <Copy className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/seller"
              ? pathname === "/seller"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-white text-[#0b467e] shadow-md font-semibold"
                  : "text-blue-100 hover:bg-white/12 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/15 shrink-0">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-200 hover:bg-red-500/20 hover:text-white cursor-pointer transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}

export function SellerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAuthenticated, logout, openAuthModal } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f0f6ff] flex items-center justify-center">
        <div className="h-9 w-9 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-[#f0f6ff] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-lg border border-blue-100">
          <Store className="w-12 h-12 text-primary mx-auto" />
          <h1 className="text-xl font-bold text-gray-900">Seller Portal</h1>
          <p className="text-sm text-gray-500">
            Sign in with your seller account to manage your shop and products.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => router.push("/")}>
              Home
            </Button>
            <Button
              onClick={() => {
                router.push("/");
                openAuthModal("signin");
              }}
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (user.role !== "seller" && user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#f0f6ff] flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-lg border border-blue-100">
          <ShieldAlert className="w-12 h-12 text-amber-500 mx-auto" />
          <h1 className="text-xl font-bold text-gray-900">Seller Access Required</h1>
          <p className="text-sm text-gray-500">
            Your account is registered as a Buyer. Create a shop to open the Seller Dashboard.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => router.push("/")}>
              Storefront
            </Button>
            <Button onClick={() => router.push("/profile?becomeSeller=1")}>
              Become a Seller
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const sellerShortId = user.seller?.id?.slice(0, 8).toUpperCase() || "NEW";

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(user.seller?.id || user.id);
      toast.success("Seller ID copied!");
    } catch {
      toast.error("Could not copy ID");
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="flex min-h-screen w-full bg-[#f0f5fb]">
      {/* Desktop Sidebar: always visible >= 768px */}
      <aside
        style={SIDEBAR_STYLE}
        className="hidden md:flex md:flex-col w-[248px] shrink-0 h-screen sticky top-0 shadow-lg z-30"
      >
        <SidebarContent
          pathname={pathname}
          user={user}
          sellerShortId={sellerShortId}
          onCopyId={copyId}
          onNavigate={() => setMobileOpen(false)}
          onLogout={handleLogout}
        />
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            style={SIDEBAR_STYLE}
            className="relative w-[260px] max-w-[85vw] h-full shadow-2xl z-10"
          >
            <SidebarContent
              pathname={pathname}
              user={user}
              sellerShortId={sellerShortId}
              onCopyId={copyId}
              onNavigate={() => setMobileOpen(false)}
              onLogout={handleLogout}
              onCloseMobile={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 w-full">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-700"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-sm font-bold text-slate-900 leading-tight">
                Seller Workspace
              </p>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                {user.seller?.shopName || getDisplayName(user)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <NotificationsBell />
            <Link
              href="/seller/add-product"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Product
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Storefront</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 w-full p-4 sm:p-5 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

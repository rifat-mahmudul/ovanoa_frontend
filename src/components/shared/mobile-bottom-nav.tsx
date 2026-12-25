"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Grid2X2,
  Heart,
  Home,
  MessageCircle,
  User,
} from "lucide-react";
import { useAuth } from "@/providers/auth-provider";

const ITEMS = [
  { href: "/", label: "Home", icon: Home, requiresAuth: false },
  { href: "/products", label: "Explore", icon: Grid2X2, requiresAuth: false },
  { href: "/messages", label: "Chat", icon: MessageCircle, requiresAuth: true },
  { href: "/wishlist", label: "Wishlist", icon: Heart, requiresAuth: true },
  { href: "/profile", label: "Account", icon: User, requiresAuth: true },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { isAuthenticated, openAuthModal } = useAuth();

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
    >
      <div className="grid grid-cols-5 h-16 px-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.requiresAuth && !isAuthenticated ? "#" : item.href}
              onClick={(e) => {
                if (item.requiresAuth && !isAuthenticated) {
                  e.preventDefault();
                  openAuthModal("signin");
                }
              }}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                active ? "text-primary" : "text-slate-500 hover:text-slate-900"
              }`}
            >
              <span
                className={`flex items-center justify-center w-9 h-6 rounded-full transition-colors ${
                  active ? "bg-primary/12" : ""
                }`}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.4 : 2} />
              </span>
              <span className={active ? "font-semibold" : ""}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

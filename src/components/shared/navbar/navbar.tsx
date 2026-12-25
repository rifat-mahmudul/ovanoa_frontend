"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  MessageCircle,
  Store,
  User,
} from "lucide-react";
import Searchbar from "./searchbar";
import { SigninModal } from "@/features/auth/sign-in-modal";
import { SingUpModal } from "@/features/auth/sign-up-modal";
import { OtpModal } from "@/features/auth/otp-modal";
import { CreatePasswordModal } from "@/features/auth/create-password-modal";
import { SetCountryModal } from "@/features/auth/set-country-modal";
import { ForgetPasswordModal } from "@/features/auth/forget-password";
import { useAuth } from "@/providers/auth-provider";
import { getDisplayName } from "@/lib/utils";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const QUICK_COUNTRIES = [
  { code: "US", label: "United States" },
  { code: "BD", label: "Bangladesh" },
  { code: "GB", label: "United Kingdom" },
  { code: "CA", label: "Canada" },
  { code: "AU", label: "Australia" },
  { code: "IN", label: "India" },
  { code: "JP", label: "Japan" },
  { code: "AE", label: "UAE" },
];

const Navbar = () => {
  const {
    user,
    isAuthenticated,
    country,
    setCountryPreference,
    logout,
    activeModal,
    openAuthModal,
    closeAuthModal,
  } = useAuth();
  const router = useRouter();

  const [authEmail, setAuthEmail] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [otpPurpose, setOtpPurpose] = useState<"signup" | "forgot">("signup");
  const [countryOpen, setCountryOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignupSuccess = (email: string) => {
    setAuthEmail(email);
    setOtpPurpose("signup");
    openAuthModal("otp");
  };

  const handleForgetPasswordSuccess = (email: string) => {
    setAuthEmail(email);
    setOtpPurpose("forgot");
    openAuthModal("otp");
  };

  const handleOtpSuccess = (token: string) => {
    setSetupToken(token);
    openAuthModal("password");
  };

  const handlePasswordSuccess = () => {
    if (otpPurpose === "forgot") {
      setSetupToken("");
      openAuthModal("signin");
    } else {
      openAuthModal("country");
    }
  };

  const handleSignupComplete = () => {
    setAuthEmail("");
    setSetupToken("");
    closeAuthModal();
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    router.push("/");
  };

  return (
    <div className="bg-white/95 border-b border-gray-100">
      <div className="py-4 container">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/logo.png"
              alt="Ovanoa"
              width={184}
              height={48}
              className="w-[120px] sm:w-[150px] h-auto lg:w-[180px]"
              priority
            />
          </Link>

          <div className="hidden lg:block flex-1 max-w-[480px]">
            <Searchbar />
          </div>

          <div className="text-sm text-[#4B5563] flex items-center gap-4 sm:gap-5">
            {/* Country Selector (matches Figma) */}
            <Popover open={countryOpen} onOpenChange={setCountryOpen}>
              <PopoverTrigger className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 cursor-pointer text-xs font-semibold text-gray-700">
                <span>{country}</span>
                <ChevronDown className="h-3.5 w-3.5 text-gray-500" />
              </PopoverTrigger>
              <PopoverContent align="end" className="w-44 p-1">
                {QUICK_COUNTRIES.map((c) => (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => {
                      setCountryPreference(c.code);
                      setCountryOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-md hover:bg-primary/10 hover:text-primary cursor-pointer flex items-center justify-between ${
                      country === c.code
                        ? "bg-primary/10 text-primary font-semibold"
                        : ""
                    }`}
                  >
                    <span>{c.label}</span>
                    <span className="font-mono text-[11px]">{c.code}</span>
                  </button>
                ))}
              </PopoverContent>
            </Popover>

            <Link
              href={isAuthenticated ? "/wishlist" : "#"}
              onClick={(e) => {
                if (!isAuthenticated) {
                  e.preventDefault();
                  openAuthModal("signin");
                }
              }}
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              title="Wishlist"
            >
              <Heart className="h-5 w-5" />
            </Link>

            <Link
              href={isAuthenticated ? "/messages" : "#"}
              onClick={(e) => {
                if (!isAuthenticated) {
                  e.preventDefault();
                  openAuthModal("signin");
                }
              }}
              className="flex items-center gap-1.5 hover:text-primary transition-colors"
              title="Chat"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="hidden md:inline font-medium">Chat</span>
            </Link>

            {isAuthenticated && user ? (
              <Popover open={menuOpen} onOpenChange={setMenuOpen}>
                <PopoverTrigger className="flex items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-100 cursor-pointer">
                  <div className="h-8 w-8 rounded-full bg-primary/10 text-primary font-semibold flex items-center justify-center text-xs overflow-hidden">
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={getDisplayName(user)}
                        width={32}
                        height={32}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      getDisplayName(user).charAt(0).toUpperCase()
                    )}
                  </div>
                  <span className="hidden md:inline font-medium text-gray-800 max-w-[120px] truncate">
                    {getDisplayName(user)}
                  </span>
                </PopoverTrigger>
                <PopoverContent align="end" className="w-52 p-1.5 space-y-0.5">
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-md hover:bg-gray-100"
                  >
                    <User className="h-4 w-4 text-gray-500" />
                    <span>My Profile</span>
                  </Link>
                  <Link
                    href="/wishlist"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-md hover:bg-gray-100"
                  >
                    <Heart className="h-4 w-4 text-gray-500" />
                    <span>Wishlist</span>
                  </Link>
                  {user.seller ? (
                    <Link
                      href="/seller"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-md hover:bg-primary/10 text-primary font-medium"
                    >
                      <Store className="h-4 w-4" />
                      <span>Seller Dashboard</span>
                    </Link>
                  ) : (
                    <Link
                      href="/profile?becomeSeller=1"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-md hover:bg-primary/10 text-primary font-medium"
                    >
                      <Store className="h-4 w-4" />
                      <span>Become a Seller</span>
                    </Link>
                  )}
                  {user.role === "admin" && (
                    <a
                      href={process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3002"}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-sm rounded-md hover:bg-primary/10 text-primary font-medium"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Admin Panel</span>
                    </a>
                  )}
                  <div className="border-t border-gray-100 my-1" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-md hover:bg-red-50 text-red-600 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Log Out</span>
                  </button>
                </PopoverContent>
              </Popover>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal("signin")}
                className="flex items-center gap-2 cursor-pointer font-medium hover:text-primary transition-colors"
              >
                <User className="h-5 w-5" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="lg:hidden container pb-4">
        <Searchbar />
      </div>

      <SigninModal
        open={activeModal === "signin"}
        onOpenChange={(open) => !open && closeAuthModal()}
        onCreateAccountClick={() => openAuthModal("signup")}
        onForgotPasswordClick={() => openAuthModal("forget")}
      />

      <SingUpModal
        open={activeModal === "signup"}
        onOpenChange={(open) => !open && closeAuthModal()}
        onLoginClick={() => openAuthModal("signin")}
        onSuccess={handleSignupSuccess}
      />

      <ForgetPasswordModal
        open={activeModal === "forget"}
        onOpenChange={(open) => !open && closeAuthModal()}
        onLoginClick={() => openAuthModal("signin")}
        onSuccess={handleForgetPasswordSuccess}
      />

      <OtpModal
        open={activeModal === "otp"}
        onOpenChange={(open) => !open && closeAuthModal()}
        email={authEmail}
        purpose={otpPurpose}
        onSuccess={handleOtpSuccess}
      />

      <CreatePasswordModal
        open={activeModal === "password"}
        onOpenChange={(open) => !open && closeAuthModal()}
        email={authEmail}
        setupToken={setupToken}
        purpose={otpPurpose}
        onSuccess={handlePasswordSuccess}
      />

      <SetCountryModal
        open={activeModal === "country"}
        onOpenChange={(open) => !open && closeAuthModal()}
        email={authEmail}
        setupToken={setupToken}
        onSuccess={handleSignupComplete}
      />
    </div>
  );
};

export default Navbar;

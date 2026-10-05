"use client";
import Image from "next/image";
import { MessageCircle, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import Searchbar from "./searchbar";
import { useState } from "react";
import { SigninModal } from "@/features/auth/sign-in-modal";
import { SingUpModal } from "@/features/auth/sign-up-modal";
import { OtpModal } from "@/features/auth/otp-modal";

const Navbar = () => {
  const [activeModal, setActiveModal] = useState<
    "signin" | "signup" | "otp" | null
  >(null);

  return (
    <div>
      <div className="py-5 container">
        <div className="flex items-center justify-between">
          <Link href={`/`}>
            <div>
              <Image
                src={`/logo.png`}
                alt="logo.png"
                width={1000}
                height={1000}
                className="w-[110px] sm:w-[140px] h-auto lg:w-[184px]"
              />
            </div>
          </Link>

          <div className="hidden lg:block">
            <Searchbar />
          </div>

          <div className="text-lg text-[#585858] flex items-center gap-6">
            <button>
              <ShoppingCart className="h-5 w-5" />
            </button>

            <button>
              <MessageCircle className="h-5 w-5" />
            </button>

            <button
              onClick={() => setActiveModal("signin")}
              className="flex items-center gap-2 cursor-pointer"
            >
              <User className="h-5 w-5" />
              <h4>Sign In</h4>
            </button>
          </div>
        </div>
      </div>

      <div className="w-full h-1 border-t border-[##F9FAFB]"></div>

      <div className="lg:hidden container mt-5">
        <div>
          <Searchbar />
        </div>
      </div>

      <SigninModal
        open={activeModal === "signin"}
        onOpenChange={(open) => !open && setActiveModal(null)}
        onCreateAccountClick={() => setActiveModal("signup")}
        onForgotPasswordClick={() => setActiveModal("otp")}
      />

      <SingUpModal
        open={activeModal === "signup"}
        onOpenChange={(open) => !open && setActiveModal(null)}
        onLoginClick={() => setActiveModal("signin")}
      />

      <OtpModal
        open={activeModal === "otp"}
        onOpenChange={(open) => !open && setActiveModal(null)}
        onResendOtp={() => setActiveModal("otp")}
      />
    </div>
  );
};

export default Navbar;

"use client";
import Image from "next/image";
import { MessageCircle, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import Searchbar from "./searchbar";

const Navbar = () => {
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

            <button className="flex items-center gap-2">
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
    </div>
  );
};

export default Navbar;

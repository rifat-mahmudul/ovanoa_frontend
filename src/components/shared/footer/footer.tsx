import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-[#0a4275] via-[#0d4d88] to-[#1a5fa3] text-white py-12 mt-16">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col space-y-5">
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Ovanoa"
              width={184}
              height={48}
              className="w-[140px] lg:w-[170px] h-auto brightness-0 invert"
            />
          </Link>

          <p className="text-sm text-blue-100/80 max-w-xs leading-relaxed">
            Find trusted suppliers, check bulk pricing, and talk directly with
            sellers in one place.
          </p>

          <div className="flex space-x-5 pt-2">
            <FaFacebookF className="w-4 h-4 cursor-pointer hover:text-blue-300 transition-colors" />
            <FaInstagram className="w-4 h-4 cursor-pointer hover:text-blue-300 transition-colors" />
            <FaTwitter className="w-4 h-4 cursor-pointer hover:text-blue-300 transition-colors" />
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-base font-semibold mb-5">Quick Links</h3>
          <ul className="space-y-3 text-sm text-blue-100/80">
            <li>
              <Link href="/products" className="hover:text-white transition-colors">
                Browse Products
              </Link>
            </li>
            <li>
              <Link
                href="/products?bestDeals=true"
                className="hover:text-white transition-colors"
              >
                Today&apos;s Best Deals
              </Link>
            </li>
            <li>
              <Link
                href="/profile?becomeSeller=1"
                className="hover:text-white transition-colors"
              >
                Become a Seller
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-white transition-colors">
                Favorite Products
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h3 className="text-base font-semibold mb-5">Customer Service</h3>
          <ul className="space-y-3 text-sm text-blue-100/80">
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/seller" className="hover:text-white transition-colors">
                Seller Portal
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col">
          <h3 className="text-base font-semibold mb-5">Contact Us</h3>
          <div className="space-y-3 text-sm text-blue-100/80">
            <p>100 Commerce Blvd, Suite 400</p>
            <p>Wilmington, DE 19801</p>
            <p className="pt-2">
              Email: <span className="text-white">support@ovanoa.com</span>
            </p>
            <p>
              Phone: <span className="text-white">+1 (800) 555-0199</span>
            </p>
          </div>
        </div>
      </div>

      <div className="container mt-10 pt-6 border-t border-white/20 text-center">
        <p className="text-xs text-white/80">
          © {new Date().getFullYear()} Ovanoa. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

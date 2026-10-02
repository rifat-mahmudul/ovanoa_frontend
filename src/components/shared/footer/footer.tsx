import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-[#0a4275] bg-gradient-to-t from-[#0a4275] via-[#0a4275] to-[#1a5fa3] text-white py-12 mt-16">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand & Social Section */}
        <div className="flex flex-col space-y-5">
          <div>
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
          </div>

          <p className="text-sm text-blue-100/80 max-w-xs leading-relaxed">
            Lorem ipsum is a dummy or placeholder text commonly used in graphic
            design.
          </p>

          <div className="flex space-x-5 pt-2">
            <FaFacebookF className="w-5 h-5 cursor-pointer hover:text-blue-400 transition-colors" />
            <FaInstagram className="w-5 h-5 cursor-pointer hover:text-blue-400 transition-colors" />
            <FaTwitter className="w-5 h-5 cursor-pointer hover:text-blue-400 transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-3 text-sm text-blue-100/70">
            <li className="hover:text-white cursor-pointer transition-colors">
              About Us
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              Mission
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              Become a Seller
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              Favorite Products
            </li>
          </ul>
        </div>

        {/* Customer Service */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Customer Service</h3>
          <ul className="space-y-3 text-sm text-blue-100/70">
            <li className="hover:text-white cursor-pointer transition-colors">
              FAQs
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              Contact Us
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              Privacy Policy
            </li>
            <li className="hover:text-white cursor-pointer transition-colors">
              Terms & Conditions
            </li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
          <div className="space-y-3 text-sm text-blue-100/70">
            <p>123 Organic Way</p>
            <p>Farmville, CA 90210</p>
            <p className="pt-2">
              Email: <span className="text-blue-100">info@tablefresh.com</span>
            </p>
            <p>
              Phone: <span className="text-blue-100">(000) 123-0000</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="container mt-12 pt-8 border-t border-white/50 text-center">
        <p className="text-xs text-white/80">
          © 2025 ImexFlow. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

"use client";
import Image from "next/image";
import { CheckCircle2, Image as ImageIcon, Store, Info } from "lucide-react";

export default function ShopDetails() {
  return (
    <div className="min-h-screen bg-[#F0F6FE] rounded-xl py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased text-neutral-800">
      <div className="container mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div></div>

          {/* Verified Badge */}
          <div>
            <span className="inline-flex items-center gap-1 px-3.5 py-1 text-xs font-semibold text-[#1877F2] bg-[#DCEAFE] rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5 fill-current text-white stroke-[#1877F2] stroke-[2.5]" />
              Verified
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-[#E9EFF7]">
          {/* Banner Placeholder */}
          <div className="relative w-full h-44 sm:h-56 bg-[#B9D5F1] rounded-xl flex items-center justify-center">
            <ImageIcon className="w-16 h-16 text-white stroke-[1.4]" />
          </div>

          {/* Avatar and Shop Details */}
          <div className="relative flex flex-col sm:flex-row sm:items-end gap-5 px-4 -mt-12 sm:-mt-14">
            {/* Shop Avatar Circle */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#96C2EC] border-[4px] border-white shadow-sm flex items-center justify-center shrink-0">
              <Store className="w-10 h-10 sm:w-12 sm:h-12 text-white stroke-[1.8]" />
            </div>

            {/* Shop Title Info */}
            <div className="pb-1">
              <h2 className="text-lg font-bold text-neutral-800 leading-tight">
                Shop Name
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5 font-normal">
                From 20 Jan 2026
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-[#E9EFF7]">
          <h3 className="text-sm font-semibold text-neutral-900 mb-4">
            About Shop
          </h3>

          <div className="w-full min-h-[170px] rounded-lg border border-[#D5E3F5] bg-[#f3f9ff] p-4 text-sm text-neutral-500 leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry&apos;s standard dummy
            text ever since the 1500s, when an unknown printer took a galley of
            type and scrambled it to make a type specimen book.
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] border border-[#E9EFF7]">
          <h3 className="text-sm font-semibold text-neutral-900 mb-4">
            About Seller
          </h3>

          <div className="w-full rounded-lg border border-[#D5E3F5] bg-[#f3f9ff] p-5 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
            {/* Avatar Image */}
            <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-neutral-200">
              <Image
                src="/placeholder.png"
                alt="Shop Owner"
                fill
                className="object-cover"
              />
            </div>

            {/* Owner & Email Details */}
            <div className="space-y-2">
              <div>
                <p className="text-xs text-neutral-400">Shop Owner</p>
                <p className="text-xs font-semibold text-neutral-900 mt-0.5">
                  Sagar Khan
                </p>
              </div>
              <div>
                <p className="text-xs text-neutral-400">Email</p>
                <p className="text-xs font-semibold text-neutral-900 mt-0.5">
                  sagar@gmail.com
                </p>
              </div>
            </div>

            {/* Address Box */}
            <div className="w-full md:w-auto md:min-w-[320px] space-y-1">
              <p className="text-xs text-neutral-400">Address</p>
              <div className="w-full flex items-center gap-2 px-3.5 py-2.5 bg-[#E4F0FC] border border-[#CFE3F9] rounded-md text-xs text-neutral-600 font-medium">
                <Info className="w-4 h-4 text-neutral-500 shrink-0" />
                <span>No addresses added</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

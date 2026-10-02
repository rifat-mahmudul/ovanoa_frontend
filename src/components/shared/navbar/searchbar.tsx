import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React from "react";

const Searchbar = () => {
  return (
    <div>
      <div className="relative">
        <Input
          className="h-[48px] lg:w-[466px] rounded-3xl bg-[#ebf5ff] placeholder:opacity-85 border border-primary"
          placeholder="Search  for product or brand"
        ></Input>

        <div className="bg-primary h-8 w-8 rounded-full text-white flex flex-col items-center justify-center absolute right-2 top-[16%]">
          <Search className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
};

export default Searchbar;

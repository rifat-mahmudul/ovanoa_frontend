import Image from "next/image";
import Link from "next/link";
import React from "react";

const SingleAds = () => {
  return (
    <div>
      <Link href={`#`}>
        <div>
          <Image
            src={`/single-ads.png`}
            alt="img.png"
            width={1000}
            height={1000}
            className="h-[400px] w-full"
          />
        </div>
      </Link>
    </div>
  );
};

export default SingleAds;

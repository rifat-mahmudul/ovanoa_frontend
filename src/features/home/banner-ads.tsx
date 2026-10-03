import Image from "next/image";

const BannerAds = () => {
  return (
    // Grid: 1 column on mobile, 2 columns on medium screens+
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:h-[500px]">
      {/* Main Large Image - Shorter on mobile (200px) */}
      <div className="w-full h-[200px] md:h-full relative">
        <Image
          src="/01.png"
          alt="Banner 1"
          fill
          className="object-cover rounded-xl"
        />
      </div>

      {/* Right Side Grid - Also shorter on mobile to match */}
      <div className="grid grid-cols-2 gap-4 h-[200px] md:h-full">
        {/* Left Column (Stacked images) */}
        <div className="grid grid-rows-2 gap-4">
          <div className="relative w-full h-full">
            <Image
              src="/02.png"
              alt="Banner 2"
              fill
              className="object-cover rounded-xl"
            />
          </div>
          <div className="relative w-full h-full">
            <Image
              src="/03.png"
              alt="Banner 3"
              fill
              className="object-cover rounded-xl"
            />
          </div>
        </div>

        {/* Right Column (Single tall image) */}
        <div className="relative w-full h-full">
          <Image
            src="/04.png"
            alt="Banner 4"
            fill
            className="object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};

export default BannerAds;

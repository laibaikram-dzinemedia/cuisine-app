import React from "react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div className="bg-banner h-screen bg-cover ">
      <div className="flex flex-col items-center justify-center h-full max-w-[600px] mx-auto text-center">
        <h1 className="text-[80px]  font-serif ">Best food for your taste</h1>

        <p className="text-[20px] mb-5">
          Discover delectable cuisine and unforgettable moments in our
          welcoming, culinary haven.
        </p>

        <div className="flex  items-center gap-4">
          <Link href="/login">
            <button className="px-10 py-5 font-medium   border border-gray-300 rounded-full  bg-[#ec5600]   text-white transition">
              Book a Table
            </button>
          </Link>
          <Link href="/signup">
            <button className="px-10 py-5 font-medium text-gray-700 border border-gray-300 rounded-full hover:bg-[#ec5600] hover:text-white transition">
              Explore Menu
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;

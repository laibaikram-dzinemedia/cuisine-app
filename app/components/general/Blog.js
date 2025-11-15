import Image from "next/image";
import React from "react";
import images from "@/app/imagesPath";

const Blog = () => {
  return (
    <div className="bg-[#eaeaea] ">
      <div className="flex items-center justify-center gap-10 max-w-[1300px] mx-auto py-20 ">
        <Image src={images.about} alt="blog" width={596} height={563} />
        <div className="max-w-[500px]">
          <h2 className="text-[50px]">
            We provide healthy food for your family.
          </h2>
          <p className="mb-5 text-[18px]">
            Our story began with a vision to create a unique dining experience
            that merges fine dining, exceptional service, and a vibrant
            ambiance. Rooted in city's rich culinary culture, we aim to honor
            our local roots while infusing a global palate.
          </p>
          <p className="text-[18px]">
            At place, we believe that dining is not just about food, but also
            about the overall experience. Our staff, renowned for their warmth
            and dedication, strives to make every visit an unforgettable event.
          </p>
          <button className=" my-10 px-10 py-5 font-medium border border-gray-300 rounded-full  bg-[#ec5600]   text-white transition">
            Book a Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;

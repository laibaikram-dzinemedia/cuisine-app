import React from "react";
import Image from "next/image";
import images from "@/app/imagesPath";

const Cards = ({ cardImg, title, subtitle, cardBtn }) => {
  return (
    <div className="flex flex-col items-center justify-center max-w-[300px] border  rounded-12  px-9 py-11">
      <Image src={cardImg} alt="cards" height={88} width={88} />
      <h3 className="font-medium text-[20px] my-7.5">{title} </h3>
      <p className="text-base text-center">{subtitle}</p>
      <button className="font-medium text-sm my-6 hover:underline text-[#ec5600]">
        {cardBtn}
      </button>
    </div>
  );
};
export default Cards;

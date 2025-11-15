import React from "react";
import services from "./serviceData";
import Image from "next/image";

const Service = ({ img, title, subtitle }) => {
  return (
    <div className="flex flex-col items-start justify-center max-w-[305px]">
      <Image
        src={img}
        alt="Servic"
        width={305}
        height={200}
        className="max-h-[200px] rounded-10"
      />
      <h3 className="font-medium text-[20px] mt-3 mb-5">{title}</h3>
      <p className="text-base text-gray-500">{subtitle}</p>
    </div>
  );
};

const ServicsLayout = ({ services }) => {
  return (
    <div className="flex flex-col  justify-center items-stretch m-20">
      <h1 className="text-[50px] max-w-[600px] mx-auto text-center">
        We also offer unique services for your events
      </h1>

      <div className="flex   justify-center items-stretch  gap-8 m-20">
        {services.map((item, index) => (
          <Service
            key={index}
            img={item.img}
            title={item.title}
            subtitle={item.subtitle}
          />
        ))}
      </div>
    </div>
  );
};

export default ServicsLayout;

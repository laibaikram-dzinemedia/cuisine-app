import React from "react";
import images from "../imagesPath";
import Image from "next/image";
import HeroSection from "../components/general/HeroSection";
import Cards from "../components/general/Cards";
import CardLayout from "../components/general/CardLayout";
import ServicsLayout from "../components/general/ServicsLayout";
import services from "../components/general/serviceData";
import Blog from "../components/general/Blog";

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <CardLayout />
      <Blog />
      <ServicsLayout services={services} />
    </>
  );
};

export default HomePage;

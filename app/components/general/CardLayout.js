import React from "react";

import images from "@/app/imagesPath";
import Cards from "./Cards";

const CardLayout = () => {
  return (
    <div className="flex   items-center justify-center  gap-8 m-20">
      <Cards
        cardImg={images.card1}
        title="Breakfast"
        subtitle="In the new era of technology we look in the future with certainty and pride for our life."
        cardBtn="Explore Menu"
      />
      <Cards
        cardImg={images.card2}
        title="Main Dishes"
        subtitle="In the new era of technology we look in the future with certainty and pride for our life."
        cardBtn="Explore Menu"
      />
      <Cards
        cardImg={images.card3}
        title="Drinks"
        subtitle="In the new era of technology we look in the future with certainty and pride for our life."
        cardBtn="Explore Menu"
      />
      <Cards
        cardImg={images.card4}
        title="Desserts"
        subtitle="In the new era of technology we look in the future with certainty and pride for our life."
        cardBtn="Explore Menu"
      />
    </div>
  );
};

export default CardLayout;

import React from "react";
import Navbar from "../components/general/Navbar";
import Footer from "../components/general/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default MainLayout;

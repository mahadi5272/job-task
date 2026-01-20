import React from "react";
import Navber from "../Component/Navber";
import { Outlet } from "react-router";
import Footer from "../Component/Footer";

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navber></Navber>

      <div className="flex-grow container mx-auto p-4">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default RootLayout;

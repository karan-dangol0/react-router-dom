import React from "react";
import Navbar from "./../components/Navbar";
import { Outlet } from "react-router-dom";
const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1 text-9xl items-center justify-center p-4 ">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;

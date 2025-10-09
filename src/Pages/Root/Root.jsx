import React from "react";
import Navbar from "../../Components/Header/Navbar";
import { Outlet } from "react-router";
import Footer from "../../Components/Footer/Footer";

const Root = () => {
  return (
    <div>
      <Navbar></Navbar>
      <div>
        {navigation.state === "loading" && (
          <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-white bg-opacity-50 z-50">
            <h1 className="text-6xl text-center">Loading...</h1>
          </div>
        )}
        <Outlet />
      </div>
      <Footer></Footer>
    </div>
  );
};

export default Root;

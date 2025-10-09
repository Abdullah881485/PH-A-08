import React from "react";
import Navbar from "../../Components/Header/Navbar";
import { Outlet, useNavigation} from "react-router";
import Footer from "../../Components/Footer/Footer";
import { ThreeCircles } from "react-loader-spinner";
// import ErrorPage from "../ErrorPage/ErrorPage";

const Root = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow relative">
        {isLoading ? (
          <div className="flex justify-center items-center py-40">
            <ThreeCircles
              visible={true}
              height="100"
              width="100"
              color="#001931"
              ariaLabel="three-circles-loading"
            />
          </div>
        ) : (
          <Outlet />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Root;

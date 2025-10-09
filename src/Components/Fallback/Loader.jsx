import React from "react";
import { ThreeCircles } from "react-loader-spinner";

const Loader = () => {
  return (
    <div className=" mx-auto my-20">
      <ThreeCircles
        visible={true}
        height="100"
        width="100"
        color="#001931"
        ariaLabel="three-circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
};

export default Loader;

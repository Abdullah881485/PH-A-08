import React from "react";
import { useNavigate } from "react-router";
import Apperror from '../../assets/error-404.png'

const ErrorPage = () => {
  const navigate = useNavigate();

  return ( 
    <div className="flex flex-col gap-6 justify-center items-center mt-20 text-center px-4 pb-50">
      <img
        src={Apperror}
        alt="Error"
        className="w-80 max-w-full"
      />

      <h1 className="text-4xl font-bold">Oops, page not found!</h1>
      <p className="text-[#627382] text-[17px]">
        The page you are looking for is not available.
      </p>
      <button
        onClick={() => navigate(-1)}
        className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] hover:opacity-90 transition-all px-8 py-2 rounded text-white text-[16px]"
      >
        Go Back!
      </button>
    </div>
  );
};

export default ErrorPage;

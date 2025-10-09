import React, { useState } from "react";
import { useLoaderData, useParams } from "react-router";
import download from '../../assets/icon-downloads.png'
import rating from '../../assets/icon-ratings.png'
import review from '../../assets/icon-review.png'
import {
  BarChart,
  Bar,
  Rectangle,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { setStoredData } from "../../utility/storedData";
import { toast, ToastContainer, Zoom } from "react-toastify";

const AppDetails = () => {
  const appData = useLoaderData();

  const [installedApps, setInstalledApps] = useState(false);
  const Data = appData;
  const { id } = useParams();
  const checkId = parseInt(id);
  const appDetails = Data.find((app) => app.id === checkId);
  const handleInstall = (clickID) => {
    const storeDetails = Data.find((app) => app.id === clickID);
    localStorage.setItem("appDetails", JSON.stringify(storeDetails));
    const success = setStoredData(clickID);

    if (success) {
      setInstalledApps(true);
      toast(`${storeDetails.title} Installed Successfully`);
    } else {
      toast(`${storeDetails.title} already Installed`, {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Zoom,
      });
    }
  };

  const ratingsData = [...appDetails.ratings].reverse();

  return (
    <div className="w-[90%] mx-auto my-10">
      <div className="flex flex-col lg:flex-row gap-10 items-center border-b-2 border-gray-300 pb-10">
        <img
          className="rounded-xl w-[40%] lg:w-[30%]"
          src={appDetails.image}
          alt=""
        />
        <div className="w-full ">
          <div className="flex flex-col gap-2 pb-10 border-b-2 border-gray-300 w-full">
            <h1 className="text-3xl font-bold">{appDetails.title}</h1>
            <p className="text-[#627382]">
              Developed by{" "}
              <a
                className=" font-semibold text-transparent bg-clip-text bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]"
                href="#"
              >
                {appDetails.companyName}
              </a>
            </p>
          </div>
          <div className="flex justify-center md:justify-normal gap-3 lg:gap-10 my-5">
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <img
                className="w-8"
                src={download}
                alt=""
              />
              <p className="text-[#627382] text-[14px] lg:text-[16px] ">
                Downloads
              </p>
              <h1 className=" text-2xl lg:text-3xl font-bold">
                {appDetails.downloads}
              </h1>
            </div>
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <img className="w-8" src={rating} alt="" />
              <p className="text-[#627382] text-[14px] lg:text-[16px] ">
                Average Ratings
              </p>
              <h1 className="text-2xl lg:text-3xl font-bold">
                {appDetails.ratingAvg}
              </h1>
            </div>
            <div className="flex flex-col items-center justify-center text-center gap-2">
              <img className="w-8" src={review} alt="" />
              <p className="text-[#627382] text-[14px] lg:text-[16px] ">
                Total Reviews
              </p>
              <h1 className="text-2xl lg:text-3xl font-bold">
                {appDetails.reviews}
              </h1>
            </div>
          </div>
          <button
            disabled={installedApps}
            onClick={() => handleInstall(appDetails.id)}
            className={`bg-[#00D390] px-5 py-2 rounded-md text-white font-semibold cursor-pointer ${
              installedApps
                ? "hover:scale-0 duration-0 opacity-70"
                : "hover:scale-105 duration-300"
            }`}
          >
            {installedApps ? "Installed" : `Install Now (${appDetails.size})`}
          </button>
        </div>
      </div>

      <div className="my-10  border-b-2 border-gray-300">
        <div className="h-100 ">
          <h1 className="text-xl font-bold">Ratings</h1>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={ratingsData}
              layout="vertical"
              margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
            >
              {/* <CartesianGrid strokeDasharray="3 3" /> */}
              <XAxis type="number" axisLine={false} tickLine={false} />
              <YAxis
                dataKey="name"
                type="category"
                axisLine={false}
                tickLine={false}
              />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#ff9800" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h1 className="text-xl font-bold">Description</h1>
        <p className="text-gray-500 my-5">{appDetails.description}</p>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Zoom}
      ></ToastContainer>
    </div>
  );
};

export default AppDetails;

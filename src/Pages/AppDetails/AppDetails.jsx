import React, { use, useState } from "react";
import { Link, useParams } from "react-router";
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

const AppDetails = ({ appData}) => {
    const [installedApps, setInstalledApps] = useState(false);
  const Data = use(appData);
  const { id } = useParams();
  const checkId = parseInt(id);
  const appDetails = Data.find((app) => app.id === checkId);
  const handleInstall = (id) => {
    setInstalledApps(true);
    alert(`app with id ${id} installed successfully`);

  }

  return (
    <div className="w-[90%] mx-auto my-10">
      <div className="flex gap-10 items-center border-b-2 border-gray-300 pb-10">
        <img  className="rounded-xl w-[30%]" src={appDetails.image} alt="" />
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
          <div className="flex gap-10 my-5">
            <div className="flex flex-col items-center gap-2">
              <img
                className="w-8"
                src="/src/assets/icon-downloads.png"
                alt=""
              />
              <p className="text-[#627382]">Downloads</p>
              <h1 className="text-3xl font-bold">{appDetails.downloads}</h1>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img className="w-8" src="/src/assets/icon-ratings.png" alt="" />
              <p className="text-[#627382]">Average Ratings</p>
              <h1 className="text-3xl font-bold">{appDetails.ratingAvg}</h1>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img className="w-8" src="/src/assets/icon-review.png" alt="" />
              <p className="text-[#627382]">Total Reviews</p>
              <h1 className="text-3xl font-bold">{appDetails.reviews}</h1>
            </div>
          </div>
          <button disabled={installedApps} onClick={() => handleInstall(appDetails.id)} className="bg-[#00D390] px-5 py-2 rounded-md text-white font-semibold cursor-pointer">
            {installedApps ? "Installed" : `Install Now (${appDetails.size})`}
          </button>
        </div>
      </div>

      <div className="my-10  border-b-2 border-gray-300">
        <div className="h-100 ">
          <h1 className="text-xl font-bold">Ratings</h1>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={appDetails.ratings}
              layout="vertical"
              margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
            >
              {/* <CartesianGrid strokeDasharray="3 3" /> */}
              <XAxis type="number" axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} />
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
    </div>
  );
};

export default AppDetails;

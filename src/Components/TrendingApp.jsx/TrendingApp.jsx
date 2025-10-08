import { ArrowDownToLine, Star } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const TrendingApp = ({ trendApp }) => {
  return (
    <Link to={`/appDetails/${trendApp.id}`}>
      <div className="flex flex-col p-4 border border-gray-300 rounded-lg shadow-md gap-3 bg-white cursor-pointer hover:scale-105 duration-300">
        <img
          className="h-50 w-full object-cover rounded-lg"
          src={trendApp.image}
          alt="image"
        />
        <h2 className="text-lg font-semibold">{trendApp.title}</h2>
        <div className="flex justify-between items-center">
          <span className="bg-[#F1F5E8] px-2 rounded text-[#00D390] flex gap-1.5 items-center">
            <ArrowDownToLine size={16} /> {trendApp.downloads}
          </span>
          <span className="bg-[#FFF0E1] px-2 rounded text-[#FF8811] flex gap-1.5 items-center">
            <Star size={16}></Star>
            {trendApp.ratingAvg}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TrendingApp;

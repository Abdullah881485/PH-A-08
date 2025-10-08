import React from "react";
import { ArrowDownToLine, Star } from "lucide-react";
import { Link } from "react-router";

const Application = ({ app }) => {
  return (
    <Link to={`/appDetails/${app.id}`}>
      <div className="flex flex-col p-4 border border-gray-300 rounded-lg shadow-md gap-3 bg-white cursor-pointer hover:scale-105 duration-300">
        <img
          className="h-50 w-full object-cover rounded-lg"
          src={app.image}
          alt="image"
        />
        <h2 className="text-lg font-semibold">{app.title}</h2>
        <div className="flex justify-between items-center">
          <span
            className="bg-[#F1F5E8] px-2 rounded text-[#00D390] flex gap-1.5 items-center"
            href="#"
          >
            <ArrowDownToLine size={16} /> {app.downloads}
          </span>
          <span
            className="bg-[#FFF0E1] px-2 rounded text-[#FF8811] flex gap-1.5 items-center"
            href="#"
          >
            <Star size={16}></Star>
            {app.ratingAvg}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default Application;

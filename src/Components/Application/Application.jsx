import React from 'react';
import { ArrowDownToLine, Star } from "lucide-react";

const Application = ({app}) => {
    
    return (
        <div className="flex flex-col p-4 border border-gray-300 rounded-lg shadow-md gap-3 bg-white cursor-pointer">
            <img className="h-50 w-full object-cover rounded-lg" src={app.image} alt="image" />
            <h2 className="text-lg font-semibold">{app.title}</h2>
            <div className="flex justify-between items-center">
                <a className="bg-[#F1F5E8] px-2 rounded text-[#00D390] flex gap-1.5 items-center" href="#"><ArrowDownToLine size={16} /> {app.downloads}</a>
                <a className="bg-[#FFF0E1] px-2 rounded text-[#FF8811] flex gap-1.5 items-center" href="#"><Star size={16}></Star>{app.ratingAvg}</a>
            </div>
        </div>
    );
};

export default Application;
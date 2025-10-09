import { ArrowDownToLine, Star } from "lucide-react";

const InstallUI = ({ app , handleUninstall }) => {
    

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-5 text-center font-medium lg:text-start justify-between items-center bg-white p-5 rounded-lg">
        <div className="flex flex-col lg:flex-row gap-5 items-center">
          <img
            className="w-20 h-20 rounded-md bg-gray-300 object-cover"
            src={app.image}
            alt=""
          />
          <div className="flex flex-col gap-3">
            <h1>{app.title}</h1>
            <div className="flex gap-3 items-center">
              <span
                className=" px-2 rounded text-[#00D390] flex gap-1.5 items-center"
                href="#"
              >
                <ArrowDownToLine size={16} /> {app.downloads}
              </span>
              <span
            className=" px-2 rounded text-[#FF8811] flex gap-1.5 items-center"
            href="#"
          >
            <Star size={16}></Star>
            {app.ratingAvg}
          </span>
          <span className="text-gray-500">{app.size}</span>
            </div>
          </div>
        </div>
        <button onClick={() => handleUninstall(app.id)} className="bg-[#00D390] px-5 py-2 rounded-md text-white font-semibold cursor-pointer hover:scale-105 duration-300">
          Uninstall
        </button>
      </div>
    </div>
  );
};

export default InstallUI;

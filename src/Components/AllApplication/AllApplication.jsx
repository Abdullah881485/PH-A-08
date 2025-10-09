import { useState } from "react";
import Application from "../Application/Application";
import { Link } from "react-router";
import Loader from "../Fallback/Loader";
import searchError from '../../assets/App-Error.png'


const AllApplication = ({ allAppData }) => {
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const term = search.trim().toLowerCase();

  const handleSearch = (e) => {
    setIsLoading(true);
    setSearch(e.target.value);
    setTimeout(() => {
      setIsLoading(false)
    }, 300);
  };
  // console.log(term);
  const searchedAppData =
    term.length > 0
      ? allAppData.filter((app) => app.title.toLowerCase().includes(term))
      : allAppData;

  return (
    <div>
      <div className="flex flex-col gap-5 lg:gap-0 lg:flex-row justify-between items-center">
        <h1 className="text-xl font-semibold">
          ({searchedAppData.length}) Apps Found
        </h1>
        <label className="input">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            value={search}
            onChange={handleSearch}
            type="search"
            required
            placeholder="Search Apps"
          />
        </label>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        {isLoading? (<div className="col-span-4 flex justify-center items-center"><Loader></Loader></div>) : searchedAppData.length > 0 ? (
          searchedAppData.map((app) => (
            <Application app={app} key={app.id}></Application>
          ))
        ) : (
          <div className="flex flex-col items-center gap-5 col-span-4">
            <img className="w-1/4" src={searchError} alt="" />
            <h1 className="text-3xl font-bold">OPPS!! APP NOT FOUND</h1>
            <p className="text-gray-500">
              The App you are requesting is not found on our system. please try
              another apps
            </p>
            <Link
              className="btn text-white bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]"
              to="/"
            >
              Back Home
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllApplication;


import Application from "../Application/Application";

const AllApplication = ({ allAppData }) => {    
    
  return (
    <div>
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">
          ({allAppData .length}) Apps Found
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
          <input type="search" required placeholder="Search Apps" />
        </label>
      </div>
        <div className="grid grid-cols-4 gap-4 mt-10">
          {allAppData.map((app, index) => (
            <Application key={`${app.id}-${index}`} app={app}></Application>
          ))}
        </div>
    </div>
  );
};

export default AllApplication;

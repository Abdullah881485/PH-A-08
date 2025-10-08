
// import { useLoaderData, useParams } from "react-router";

const Installations = () => {
//   const allInstalledApp = [];
//   const allAppData = useLoaderData();;
//   const { id } = useParams();
//   const appDetails = allAppData.find((app) => app.id === parseInt(id));
//   allInstalledApp.push(appDetails);

  return (
    <div className="w-[90%] mx-auto my-10 flex flex-col gap-5">
      <h1 className="text-3xl font-bold text-center">Your Installed Apps</h1>
      <p className="text-gray-500 font-semibold text-center">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div>
        <div className="flex justify-between items-center my-5 w-full">
          <h1 className="text-xl font-bold">
            {/* {allInstalledApp.length} App Found */}
          </h1>
          <select
            defaultValue="Server location"
            className="select select-neutral"
          >
            <option disabled={true}>Server location</option>
            <option>North America</option>
            <option>EU west</option>
            <option>South East Asia</option>
          </select>
        </div>

        <div>
          <div>
            <div>
                {/* <img src={appDetails.image} alt="" /> */}
                {/* <div>{appDetails.title}</div> */}
            </div>
            <button className="bg-[#00D390] px-5 py-2 rounded-md text-white font-semibold cursor-pointer">
              Uninstall
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Installations;

import { useEffect, useState } from "react";
import { getStoredData } from "../../utility/storedData";
import InstallUI from "./InstallUI";
import Loader from "../../Components/Fallback/Loader";
import { useLoaderData } from "react-router";
import { toast, ToastContainer, Zoom } from "react-toastify";

const Installations = () => {
  const allAppData = useLoaderData();
  // console.log(allAppData);

  const [installList, setInstallList] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  // const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // setIsLoading(true)
    const storedApps = getStoredData();
    const convertedStoredApps = storedApps.map((id) => parseInt(id));
    const installationApps = allAppData.filter((app) =>
      convertedStoredApps.includes(app.id)
    );
    setInstallList(installationApps);
    //   setTimeout(() => {

    //   setIsLoading(false);
    // }, 400);
  }, [allAppData]);

  const handleUninstall = (id) => {
    const storedApps = localStorage.getItem("installedApps");
    const appDetails = localStorage.getItem("appDetails");
    if (appDetails) {
      const details = JSON.parse(appDetails);
      if (details.id === id) {
        localStorage.removeItem("appDetails");
      }
    }
    if (storedApps) {
      const installedAppsArray = JSON.parse(storedApps);
      const updatedAppsArray = installedAppsArray.filter(
        (appId) => appId !== id
      );
      localStorage.setItem("installedApps", JSON.stringify(updatedAppsArray));
    }
    setInstallList((prev) => prev.filter((app) => app.id !== id));
    toast(" ✅ App Uninstalled Successfully");
  };

  const sortedApps = (() => {
    if (sortOrder === "low to high") {
      return [...installList].sort(
        (a, b) => Number(a.downloadsnum) - Number(b.downloadsnum)
      );
    } else if (sortOrder === "high to low") {
      return [...installList].sort(
        (a, b) => Number(b.downloadsnum) - Number(a.downloadsnum)
      );
    } else {
      return installList;
    }
  })();

  return (
    <div className="w-[90%] mx-auto my-10 flex flex-col gap-5">
      <h1 className="text-3xl font-bold text-center">Your Installed Apps</h1>
      <p className="text-gray-500 font-semibold text-center">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div>
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-center my-5 w-full">
          <h1 className="text-xl font-bold">{sortedApps.length} App Found</h1>
          <label className="select flex gap-3 items-center max-w-xs w-full">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="none">Sort By Downloads</option>
              <option value="low to high">Low-&gt;High</option>
              <option value="high to low">High-&gt;Low</option>
            </select>
          </label>
        </div>
        <div className="flex w-full mx-auto flex-col gap-5">
          {sortedApps.map((app) => (
            <InstallUI
              handleUninstall={handleUninstall}
              app={app}
              key={app.id}
            ></InstallUI>
          ))}
        </div>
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

export default Installations;

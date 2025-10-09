import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import AllApps from "../Pages/AllApps/AllApps";
import AppDetails from "../Pages/AppDetails/AppDetails";
import Installations from "../Pages/Installations/Installations";

const appData = fetch(`/public/Data/AllApp.json`).then((res) => res.json());

export const router = createBrowserRouter([
    
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        loader: () => fetch(`/public/Data/TrendingApp.json`),
        path: "/",
        Component: Home,
      },
      {
        path: "/app",
        element: (
          <Suspense
            fallback={<h1 className="text-6xl text-center my-50">Loading...</h1>}
          >
            <AllApps appData={appData}></AllApps>
          </Suspense>
        ),
      },
      {
        path: "/installation",
        loader: () => fetch(`/public/Data/AllApp.json`),
        Component: Installations,
      },
      {
        path: "/appDetails/:id",
        loader: () => fetch(`/public/Data/AllApp.json`),
        Component: AppDetails,
      },
    ],
  },
]);

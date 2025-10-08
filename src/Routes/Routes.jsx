import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/Home";
import AllApps from "../Pages/AllApps/AllApps";
import Installations from "../Pages/Installations/Installations";

export const router = createBrowserRouter([
  {
    path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: ()=> fetch(`/public/Data/TrendingApp.json`),
                path: "/",
                Component: Home,
            },
            {
                path: "app",
                Component: AllApps,
            },
            {
                path: "installation",
                Component: Installations
            }
        ]
  },
]);

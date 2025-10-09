import { Suspense } from "react";
import TrendingApp from "../TrendingApp.jsx/TrendingApp";
import { NavLink } from "react-router";


const TrendingApps = ({Data}) => {
    // console.log(Data);
    
    return (
        <div className="w-[90%] mx-auto my-10">
            <h1 className="text-center text-3xl font-bold">All Trending Apps</h1>
            <p className="text-center text-[#627382] py-5"> Explore All Trending Apps on the Market developed by us</p>
            <Suspense fallback={<h1>Loading...</h1>}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {
                    Data.map(trendApp => <TrendingApp key={trendApp.id} trendApp={trendApp}></TrendingApp>)
                    }
                </div>
            </Suspense>
            <div className="text-center mt-8">
                <NavLink to="/app" className="bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] cursor-pointer px-7 py-2 rounded-md text-white">Show All</NavLink>
            </div>
        </div>
    );
};

export default TrendingApps;
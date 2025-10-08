import { Suspense } from "react";
import TrendingApp from "../TrendingApp.jsx/TrendingApp";


const TrendingApps = ({Data}) => {
    // console.log(Data);
    
    return (
        <div>
            <h1>All Trending Apps</h1>
            <Suspense>
                {
                    Data.map(trendApp => <TrendingApp key={trendApp.id} trendApp={trendApp}></TrendingApp>)
                }
            </Suspense>
        </div>
    );
};

export default TrendingApps;
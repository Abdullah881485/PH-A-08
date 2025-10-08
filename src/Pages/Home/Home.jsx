import React from 'react';
import Banner from '../../Components/Banner/Banner';
import Trending from './Trending';
import TrendingApps from '../../Components/TrendingApps/TrendingApps';
import { useLoaderData } from 'react-router';

const Home = () => {
    const Data = useLoaderData();

    return (
        <div>
            <Banner></Banner>
            <Trending></Trending>
            <TrendingApps Data={Data}></TrendingApps>
        </div>
    );
};

export default Home;
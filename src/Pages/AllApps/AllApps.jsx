// import React, { use } from 'react';
import AllApplication from '../../Components/AllApplication/AllApplication';
import { useLoaderData } from 'react-router';
// import { useLoaderData } from 'react-router';

const AllApps = (appData) => {
    const allAppData = useLoaderData(appData);
    // console.log(allAppData)
    return (
        <div className='w-[90%] mx-auto my-10 '>
            <AllApplication allAppData={allAppData}></AllApplication>
        </div>
    );
};

export default AllApps;
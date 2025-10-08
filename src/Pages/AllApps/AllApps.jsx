import React, { use } from 'react';
import AllApplication from '../../Components/AllApplication/AllApplication';

const AllApps = ({appData}) => {
    const allAppData = use(appData);
    
    return (
        <div className='w-[90%] mx-auto my-10 '>
            <h1 className='text-4xl font-bold text-center'>Our All Applications</h1>
            <p className='text-center text-[#627382] py-5'>Explore All Apps on the Market developed by us. We code for Millions</p>
            <AllApplication allAppData={allAppData}></AllApplication>
        </div>
    );
};

export default AllApps;
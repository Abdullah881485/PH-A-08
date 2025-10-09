import React, { use } from 'react';
import AllApplication from '../../Components/AllApplication/AllApplication';

const AllApps = ({appData}) => {
    const allAppData = use(appData);
    
    return (
        <div className='w-[90%] mx-auto my-10 '>
            <AllApplication allAppData={allAppData}></AllApplication>
        </div>
    );
};

export default AllApps;
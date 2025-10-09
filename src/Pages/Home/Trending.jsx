import React from 'react';

const Trending = () => {
    return (
        <div className='flex flex-col justify-center items-center gap-5 bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] py-10 text-white text-center'>
            <h1 className='text-3xl md:text-4xl font-bold'>Trusted by Millions, Built for You</h1>
            <div className='flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-25 text-[13px]'>
                <div className='flex flex-col gap-3 '>
                    <p>Total Downloads</p>
                    <h1 className=' text-4xl lg:text-5xl font-bold'>29.6M</h1>
                    <p>21% more than last month</p>
                </div>
                <div className='flex flex-col gap-3 '>
                    <p>Total Reviews</p>
                    <h1 className=' text-4xl lg:text-5xl font-bold'>906K</h1>
                    <p>46% more than last month</p>
                </div>
                <div className='flex flex-col gap-3'>
                    <p>Active Apps</p>
                    <h1 className=' text-4xl lg:text-5xl font-bold'>132+</h1>
                    <p>31 more will Launch</p>
                </div>
            </div>
        </div>
    );
};

export default Trending;
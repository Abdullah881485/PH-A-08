import React from 'react';

const ErrorPage = () => {
    return (
        <div className='flex flex-col gap-6 justify-center items-center mt-20'>
            <img src="/src/assets/error-404.png" alt="" />
            <h1 className='text-4xl font-bold'>Oops, page not found!</h1>
            <p className='text-[#627382] text-[17px]'>The page you are looking for is not available.</p>
            <button className='btn bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)] px-8 text-white text-[16px]'>Go Back!</button>
        </div>
    );
};

export default ErrorPage;
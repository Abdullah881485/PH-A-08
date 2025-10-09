import React from 'react';
const Banner = () => {
    return (
        <div className='w-[95%] md:w-[65%] mx-auto text-center flex flex-col justify-center items-center space-y-6 pt-10'>
            <h1 className='text-4xl md:text-5xl font-bold'>We Build <br /> <span className='bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent'>Productive </span>Apps</h1>
            <p className='text-[#627382]'>At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
            <div className='flex justify-center items-center gap-5'>
                <a href='https://play.google.com/store' className=' btn  '><img className='w-5' src="/src/assets/Group.png" alt="" />Google Play</a>
                <a href='https://www.apple.com/app-store/' className=' btn '><img className='w-5' src="/src/assets/fi_5977575.png" alt="" />App Store</a>
            </div>
            <img className='w-full md:w-[70%]' src="/src/assets/hero.png" alt="" />
        </div>

    );
};

export default Banner;
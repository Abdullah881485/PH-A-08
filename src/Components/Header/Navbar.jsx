import React from "react";
import { NavLink } from "react-router";
import "./Navbar.css"
import logo from '../../assets/logo.png';

const Navbar = () => {
  const links = (
    <>
      <NavLink to="/" className="mr-10 font-bold text-[15px]">Home</NavLink>
      <NavLink to="/app" className="mr-10 font-bold text-[15px]">App</NavLink>
      <NavLink to="/installation" className="mr-10 font-bold text-[15px]">Installation</NavLink>
    </>
  );
  return (
    <div className=" bg-base-100 shadow-sm ">
      <div className="navbar w-full lg:w-[90%] mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <a className=" flex justify-center items-center text-xl font-bold"><img className="w-8 lg:w-10" src={logo} alt="" /><span className="bg-gradient-to-r from-[#632ee3] to-[#9f62f2] bg-clip-text text-transparent">HERO.IO</span></a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <a href="https://github.com/Abdullah881485"
            className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-lg flex items-center justify-center text-white bg-[linear-gradient(125.07deg,rgba(99,46,227,1),rgba(159,98,242,1)_100%)]"
          >
            <i className="fa-brands fa-github"></i> Contribute
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

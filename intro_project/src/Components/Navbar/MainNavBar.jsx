import React from "react";
import Logo from "/Logo.svg";
import { Link } from "react-router-dom";
const MainNavBar = () => {
  return (
    <nav className="text-white bg-transparent backdrop-blur-md p-4 font-semibold">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-lg text-white">RLP</div>
        <ul className="hidden md:flex justify-between  space-x-10 align-baseline">
          <li className="transition duration-300 relative top-2">
            <Link to="/">Home</Link>
          </li>
          <li className="transition duration-300 relative top-2">
            <Link to="/product">Product</Link>
          </li>
          <li className="transition duration-300 relative top-2">
            <Link to="/about">About</Link>
          </li>
          {/* <button className="transition duration-300 btn  text-white px-5 py-2 rounded-md ">
            <Link to="/signin">Login</Link>
          </button>
          <button className=" transition duration-300 btn py-2 rounded-md text-white">
            <Link to="/signup">Sign Up</Link>
          </button> */}
        </ul>
        <div className="p-2 px-3 text-black bg-white rounded-md transition duration-300 hover:bg-gray-200 cursor-pointer">
          Contact Now
        </div>
        <button className="md:hidden bg-white  px-4 py-2 rounded shadow">
          Menu
        </button>
      </div>
    </nav>
  );
};

export default MainNavBar;

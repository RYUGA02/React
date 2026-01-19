import React from "react";
import logo from "../assests/logo.svg";
import { Link } from "react-router-dom";
import { toast } from "react-hot-toast";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <div className="flex justify-between items-center w-11/12 max-w-[1160px] py-4 mx-auto">


        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="Logo" className="w-40" />
        </Link>

        {/* Nav links */}
        <nav>
          <ul className="flex gap-x-6 text-lg font-medium text-white ">
            <li>
              <Link to="/" className="hover:text-blue-600">Home</Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-600">About</Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-600">Contact</Link>
            </li>
          </ul>
        </nav>

        {/* Auth buttons */}
        <div className="flex gap-x-4 items-center">
          {!isLoggedIn && (
            <Link to="/login">
              <button className="border-richblack-700 rounded-[8px]  hover:bg-gray-100 bg-richblack-800 text-richblack-100 py-[8px] px-[12px]  ">
                Login
              </button>
            </Link>
          )}

          {!isLoggedIn && (
            <Link to="/signup">
              <button className="border-richblack-700 rounded-[8px]  hover:bg-gray-100 bg-richblack-800 text-richblack-100 py-[8px] px-[12px]">
                Sign Up
              </button>
            </Link>
          )}

          {isLoggedIn && (
            <>
              <Link to="/dashboard">
                <button className="border-richblack-700 rounded-[8px]  hover:bg-gray-100 bg-richblack-800 text-richblack-100 py-[8px] px-[12px]">
                  Dashboard
                </button>
              </Link>

              <Link to="/">
                <button
                  className="border-richblack-700 rounded-[8px]  hover:bg-gray-100 bg-richblack-800   text-white py-[8px] px-[12px]"
                  onClick={() => {
                    setIsLoggedIn(false);
                    toast.success("Logout Successfully");
                  }}
                >
                  Logout
                </button>
              </Link>
            </>
          )}
        </div>

  
    </div>
  );
};

export default Navbar;

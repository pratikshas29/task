import React from "react";
import Button from "../ui/Button";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {


  
  const handleLogout = async () => {
    // await dispatch(logoutAsync());
    navigate('/login');
  };

  const { isAuthenticated, user } = useSelector((state) => state.auth);

  return (
    <header className="fixed bg-white top-0 left-0 w-full z-50 flex items-center justify-between py-4 px-8 md:px-20 shadow-md">
      <Link to="/">
        <h1 className="lg:text-4xl sm:text-3xl md:text-4xl font-extrabold text-darkBlue lg:ms-20">
Dashboard        </h1>
      </Link>

      <nav className="hidden md:flex items-center gap-6">
        <Link
          to="/posts"
          className="text-gray-700 hover:text-blue-600 font-medium transition"
        >
          Posts
        </Link>
        <Link
          to="/users"
          className="text-gray-700 hover:text-blue-600 font-medium transition"
        >
          Users
        </Link>
        {isAuthenticated ? (
          <>
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Dashboard
            </Link>
            <span className="text-gray-600 text-sm">
              {user?.name || user?.email}
            </span>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600 font-medium transition"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Register
            </Link>
          </>
        )}
    {isAuthenticated ? (

<button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
    ):(
      <></>
    )}
      </nav>


    </header>
  );
};

export default Header;

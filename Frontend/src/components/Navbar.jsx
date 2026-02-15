import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
const API_Base_Url = import.meta.env.VITE_API_Base_Url



export default function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()
    const hideLogoutPath = ["/login", "/register"]
    var showLogout = !hideLogoutPath.includes(location.pathname)

    const handleLogout = async () => {
    try {
      const response = await fetch(API_Base_Url+'auth/logout', {
        method: 'POST',
        credentials: 'include', // if you use cookies for auth
      });

      if (response.ok) {
        // Successfully logged out, redirect to login or home page
        navigate('/login');
      } else {
        console.error('Logout failed');
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-500 to-purple-600 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-white font-bold text-2xl">Tic Tac Toe</h1>
          </div>

          {/* Links */}
          <div className="hidden md:flex space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-white hover:text-gray-200'
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-white hover:text-gray-200'
              }
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                isActive
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-white hover:text-gray-200'
              }
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? 'text-white font-semibold border-b-2 border-white'
                  : 'text-white hover:text-gray-200'
              }
            >
              Contact
            </NavLink>

            {/* Logout Button */}
            {
                showLogout ? 
                <button
                onClick={handleLogout}
                className="ml-4 bg-white text-indigo-600 font-semibold px-3 py-1 rounded hover:bg-gray-100 transition"
                >
                Logout
                </button>
                :
                ""
            }
            
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <MobileMenu />
          </div>
        </div>
      </div>
    </nav>
  );
}



// Simple mobile menu for small screens
function MobileMenu() {
    const [isOpen, setIsOpen] = React.useState(false);
    const navigate = useNavigate()
    const location = useLocation()
    const hideLogoutPath = ["/login", "/register"]
    var showLogout = !hideLogoutPath.includes(location.pathname)


    const handleLogout = async () => {
    try {
        const response = await fetch(API_Base_Url+'auth/logout', {
        method: 'POST',
        credentials: 'include', // if you use cookies for auth
        });

        if (response.ok) {
        // Successfully logged out, redirect to login or home page
        navigate('/login');
        } else {
        console.error('Logout failed');
        }
    } catch (error) {
        console.error('Error logging out:', error);
    }
    };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white focus:outline-none focus:ring-2 focus:ring-white"
      >
        {isOpen ? (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-indigo-500 flex flex-col space-y-2 p-4 md:hidden">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            About
          </NavLink>
          <NavLink
            to="/services"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            Services
          </NavLink>
          <NavLink
            to="/contact"
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              isActive ? 'text-white font-bold' : 'text-white hover:text-gray-200'
            }
          >
            Contact
          </NavLink>

        {/* Logout Button */}
        {
            showLogout ? 
            <button
            onClick={handleLogout}
            className="ml-4 bg-white text-indigo-600 font-semibold px-3 py-1 rounded hover:bg-gray-100 transition"
            >
            Logout
            </button>
            :
            ""
        }

        </div>
      )}
    </>
  );
}

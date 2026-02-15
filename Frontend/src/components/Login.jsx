import React, { useState } from "react";
import {NavLink, Link, Navigate, useNavigate} from 'react-router-dom'
const API_Base_Url = import.meta.env.VITE_API_Base_Url

const Login = () => {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const navigate = useNavigate()

    // Handle form submission
    const handleLogin = (e) => {
        e.preventDefault(); // Prevent page reload

        // Simple validation example
        if (!username || !password) {
        alert("Please fill in both username and password!");
        return;
        }
        // fetch("http://localhost:4444/auth/login",{
        fetch(API_Base_Url+"auth/login",{
          method: "POST",
          body:JSON.stringify({
            username,
            password
          }),
          headers: {
            "Content-Type": "application/json"
          },
          credentials:"include"
        })
        .then((res)=>res.json())
        .then((data)=>{
          console.log("data: ", data)
          navigate("/")
        })
        .catch((err)=>{
          console.log(err.message)
        })
        // You can replace this with actual API call
        console.log("Login Attempt:", { username, password, rememberMe });
        
        // Reset form if needed
        // setUsername('');
        // setPassword('');
        // setRememberMe(false);
    };


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100"
      style={{backgroundImage:"url('https://media.istockphoto.com/id/1486667052/vector/xoxo-colorful-seamless-pattern.jpg?s=612x612&w=0&k=20&c=WX1KDJDQc3ZQeHPzcjea_81gZbE0YcQkBcoX3P-8V2U=')"}}
    >
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>
        
        <form className="space-y-4">
          {/* Username Input */}
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700"
            >
              Username
            </label>
            <input
              type="username"
              id="username"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 outline-none transition duration-200"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 outline-none transition duration-200"
              required
            />
          </div>

          {/* Remember Me + Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center">
              <input
                type="checkbox"
                disabled="true"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <span className="ml-2 text-gray-700">Remember me</span>
            </label>
            <button className="text-indigo-600 hover:underline" disabled>
              Forgot password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            // type="submit"
            onClick={handleLogin}
            className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-200"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
          <span>Or continue with</span>
        </div>

        {/* Social Buttons */}
        <div className="flex space-x-4">
          <button className="flex-1 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition duration-200" disabled>
            Google
          </button>
          <button className="flex-1 py-2 px-4 border border-gray-300 rounded-md hover:bg-gray-50 transition duration-200" disabled>
            GitHub
          </button>
        </div>

        <p className="text-center text-sm text-gray-500">
          Don’t have an account?{" "}
          {/* <a href="#" className="text-indigo-600 hover:underline">
            Sign up
          </a> */}
          <NavLink
            className="text-indigo-600 hover:underline"
            to={"/register"}
            >
                Sign up
        </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Login;

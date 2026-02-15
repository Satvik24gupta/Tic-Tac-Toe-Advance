import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
const API_Base_Url = import.meta.env.VITE_API_Base_Url;


const Register = () => {

  const navigate = useNavigate();

  // State for form fields
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);

    // Simple validation
    if (!username || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_Base_Url}auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
        credentials: "include" // if your backend uses cookies
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed!");
        setLoading(false);
        return;
      }

      console.log("Registration successful:", data);

      // Redirect to login page
      navigate("/login");

    } catch (err) {
      console.error("Register error:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100"
      style={{backgroundImage:"url('https://media.istockphoto.com/id/1486667052/vector/xoxo-colorful-seamless-pattern.jpg?s=612x612&w=0&k=20&c=WX1KDJDQc3ZQeHPzcjea_81gZbE0YcQkBcoX3P-8V2U=')"}}
    >
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">Register</h2>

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
              type="text"
              id="username"
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Your username"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 outline-none transition duration-200"
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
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

          {/* Submit Button */}
          <button
            // type="submit"
            disabled={loading}
            className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-200"
            onClick={handleRegister}
          >
            {/* Register */}
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          {/* <a href="#" className="text-indigo-600 hover:underline">
            Login
          </a> */}
          <NavLink
            className="text-indigo-600 hover:underline"
            to={"/login"}
            >
                Login
        </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;

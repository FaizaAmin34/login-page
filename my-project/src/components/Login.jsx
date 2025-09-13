import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { FiArrowUpRight } from "react-icons/fi";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-lg">
        
        {/* Heading */}
        <h1 className="text-4xl text-left font-bold text-gray-800 mb-2">Login</h1>
        <p className="text-gray-600 text-left mb-6">Hi, Welcome Back 👋</p>

        {/* Google Login */}
        <button
          type="button"
          className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-semibold py-2 px-5 rounded-md mb-6 flex items-center justify-center space-x-2"
        >
          <img
            src="https://www.google.com/favicon.ico"
            alt="Google"
            className="w-5 h-5"
          />
          <span>Login with Google</span>
        </button>

        {/* Divider with lines */}
        <div className="flex items-center my-6">
          <hr className="flex-grow border-gray-300" />
          <span className="px-3 text-gray-400 text-sm">Or Login With Email</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Form */}
        <form className="space-y-4">
          {/* Email */}
          <div>
            <label htmlFor="Email" className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              type="email"
              id="Email"
              placeholder="eg. johndoe@gmail.com"
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="Password" className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="Password"
                placeholder="Enter your password"
                required
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </button>
            </div>
          </div>

          {/* Remember me + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2">
              <input type="checkbox" className="h-4 w-4 text-blue-400" />
              <span className="text-gray-600 text-sm">Remember me</span>
            </label>
            <a href="#" className="text-blue-500 text-sm hover:underline">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded-md text-lg transition"
          >
            Login
          </button>
        </form>

        {/* Create Account */}
        <p className="text-center text-gray-500 mt-6">
          Not registered yet?{" "}
          <a
            href="#"
            className="text-blue-500 hover:underline font-semibold inline-flex items-center space-x-1"
          >
            <span>Create an Account</span>
            <FiArrowUpRight size={16} />
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;

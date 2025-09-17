import React, { useState } from 'react'
  

    // src/Login.jsx


const Login = () => {
  const [credentials, setCredentials] = useState({ identifier: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // just logging for now
    console.log("Login creds:", credentials);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 mt-10">
      <div className="bg-white w-full max-w-md p-8 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold text-center text-blue-600 mb-6">
          Login to Flipkart
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="identifier" className="block text-gray-700 text-sm mb-2">
              Email or Mobile Number
            </label>
            <input
              type="text"
              id="identifier"
              name="identifier"
              value={credentials.identifier}
              onChange={handleChange}
              placeholder="Enter email or phone"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-gray-700 text-sm mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-blue-600 hover:underline cursor-pointer">
              Forgot?
            </span>
            {/* you could add show/hide password toggle */}
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 rounded-md transition"
          >
            Login
          </button>

          <div className="flex items-center justify-center space-x-2">
            <span className="text-gray-400">OR</span>
          </div>

          <button
            type="button"
            className="w-full border border-blue-500 text-blue-500 font-semibold py-2 rounded-md hover:bg-blue-50 transition"
          >
            Request OTP
          </button>

          <p className="text-center text-sm text-gray-600">
            New to Flipkart?
            <span className="text-blue-600 hover:underline cursor-pointer"> Sign up</span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;


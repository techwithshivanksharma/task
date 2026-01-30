import React, { useEffect } from 'react'
import Register from './Register'
import { useState } from 'react'

const Login = () => {


    const [user,setUser] = useState({});

    useEffect(() => {
       async function fetchUserData() {
           try {
               const response = await fetch('https://e-commerce-mega-kart.vercel.app/api/users/profile', {  
                     method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
               });  
                const data = await response.json();
                setUser(data);
              } catch (error) { 
                console.error('Error fetching user data:', error);
                }
        } fetchUserData();                 
    },[]);    



  return (
    <div>
        <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
      <div className="backdrop-blur-md bg-white/20 border border-white/30 shadow-xl rounded-2xl p-8 w-full max-w-md text-white animate-fadeIn">
        
        {/* Title */}
        <h2 className="text-3xl font-extrabold text-center text-white-800 mb-6">
          Welcome Back!
        </h2>

        {/* Form */}
        <form onSubmit={handleLogin}>

          {/* Username Field */}
          <div className="relative mb-4 ">
            <FaUser className="absolute left-3 top-3 text-white-500" />
            <input
              type="text"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border w-full pl-10 pr-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
          </div>

          {/* Password Field */}
          <div className="relative mb-4">
            <FaLock className="absolute left-3 top-3 text-white-500" />
            <input
              type="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border w-full pl-10 pr-3 py-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none transition"
            />
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-2 bg-green-500 hover:bg-green-700 text-white rounded-md font-semibold flex items-center justify-center gap-2 transition"
          >
            <FaSignInAlt />
            Login
          </button>
        </form>

        {/* Signup link */}
        <p className="mt-4 text-center text-sm text-white-700">
          Don’t have an account?{" "}
          <span
            className="text-white-600 font-medium hover:text-yellow-500 cursor-pointer"
            onClick={() => navigate("/register")}
          >
            Create one
          </span>
        </p>
      </div>
    </div>
    </div>
  )
}

export default Login

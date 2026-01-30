import React from "react";
import { useState } from "react";


const Register = () => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://e-commerce-mega-kart.vercel.app/api/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );
      const data = await response.json();
      console.log("Api response: ", data);
    } catch (error) {
      console.error("Error during signup: ", error);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
      <div className="backdrop-blur-md bg-white/20 border border-white/30 shadow-xl rounded-2xl p-8 w-full max-w-md text-white animate-fadeIn">
        <h2 className="text-3xl font-bold mb-6 text-center drop-shadow-md">
          Create Your Account
        </h2>

        <form onSubmit={handleSignup} className="space-y-4">
          {/* Full Name */}
          <div className="flex items-center bg-white/20 rounded-lg px-3 py-2 border border-white/30">
            <FaUser className="text-white mr-3" />
            <input
              type="text"
              placeholder="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-transparent w-full text-white placeholder-white/70 outline-none"
            />
          </div>

          {/*Email*/}
          <div className="flex items-center bg-white/20 rounded-lg px-3 py-2 border border-white/30">
            <FaEnvelope className="text-white mr-3" />
            <input
              type="email"
              placeholder="Email Address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent w-full text-white placeholder-white/70 outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex items-center bg-white/20 rounded-lg px-3 py-2 border border-white/30">
            <FaLock className="text-white mr-3" />
            <input
              type="password"
              placeholder="Create Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-transparent w-full text-white placeholder-white/70 outline-none"
            />
          </div>

          {error && <p className="text-red-300 text-sm text-center">{error}</p>}

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full bg-white text-purple-700 font-semibold py-2 rounded-lg hover:bg-gray-100 transition duration-200"
          >
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-white/90">
          Already have an account?{" "}
          <span
            className="font-bold cursor-pointer hover:text-yellow-300"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;

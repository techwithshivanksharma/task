import React, { use } from "react";
import { useState, useEffect } from "react";
import { rollupVersion } from "vite";

const Profile = () => {

    const [userData, setUserData] = useState({
        name: "",
        email: "",
        role:"",
    });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch(
          "https://e-commerce-mega-kart.vercel.app/api/users/profile",
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );
        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold text-center mt-10">User Profile</h1>
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-md">
        <p className="text-lg">
          <span className="font-semibold">Name:{userData.name}</span>
        </p>
        <p className="text-lg">
          <span className="font-semibold">Email:{userData.email}</span>
        </p>
        <p className="text-lg">
          <span className="font-semibold">Role:{userData.role}</span>
        </p>
      </div>
    </div>
  );
};

export default Profile;

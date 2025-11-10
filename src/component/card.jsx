import React from "react";

const Card = ({ title, email, role, image }) => {
  return (
    <div className=" w-80 bg-white rounded-xl overflow-hidden border-2  shadow-lg transform hover:scale-105 hover:shadow-2xl transition duration-300 m-4">
      <div className="flex flex-col items-center p-6">
        {/* Circular profile picture */}
        <img
          className="w-30 h-30 rounded-full object-cover mb-4 border-4 border-blue-500"
          src={image}
          alt={title}
        />
        {/* Name */}
        <h2 className="font-bold text-2xl mb-1 text-center">{title}</h2>
        {/* Email */}
        <p className="text-gray-600 text-sm mb-1 text-center">{email}</p>
        {/* Role */}
        <p className="text-gray-500 text-sm italic text-center">{role}</p>
        {/* Button */}
      <div className="p-6 flex justify-center">
        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-2xl">
          View Profile
        </button>
      </div>
      </div>
    </div>
  );
};

export default Card;

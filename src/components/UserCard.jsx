// src/components/UserCard.jsx

import { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import React from 'react';
import { MoreVertical, Edit, Trash2 } from 'lucide-react'; // Import necessary icons

export default function UserCard({ user, onEdit, onDelete }) { // Accept onEdit and onDelete props
  const { theme } = useTheme();
  const [isFollowing, setIsFollowing] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State for the dropdown menu

  const cardClasses = theme === "light"
    ? "bg-gray-50 text-gray-800 border border-gray-100 shadow-xl"
    : "bg-gray-700 text-white border border-gray-600 shadow-xl shadow-gray-900/50";

  const secondaryTextColor = theme === "light" ? "text-gray-500" : "text-gray-300";

  const followBtnClasses = isFollowing
    ? "bg-blue-600 text-white hover:bg-blue-700"
    : "bg-orange-500 text-white hover:bg-orange-600";

  return (
    <div
      className={`p-6 m-4 w-64 rounded-3xl transition-all duration-300 transform hover:scale-[1.02] ${cardClasses} flex flex-col items-center text-center relative`} // Added `relative` for menu positioning
    >
      {/* --- Action Menu --- */}
      <div className="absolute top-4 right-4">
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <MoreVertical size={20} />
        </button>
        {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-20 border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => {
                onEdit(user); // Pass the full user object to the onEdit handler
                setIsMenuOpen(false);
              }}
              className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Edit size={16} className="mr-2" /> Edit
            </button>
            <button
              onClick={() => {
                onDelete(user.id); // Pass the user's ID to the onDelete handler
                setIsMenuOpen(false);
              }}
              className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trash2 size={16} className="mr-2" /> Delete
            </button>
          </div>
        )}
      </div>

      <div className="w-full h-auto flex justify-center items-center mt-2 mb-4">
        <img
          src={user.userprofile}
          alt={`${user.name}'s avatar`}
          className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-md"
        />
      </div>

      <div className="w-full px-4">
        <h2 className="font-extrabold text-2xl mb-1 truncate">
          {user.name || 'User Name'}
          <span className="ml-1 text-green-500">✓</span>
        </h2>
        <p className={`text-sm ${secondaryTextColor} line-clamp-3 mb-4 h-14`}>
          {user.mail || `No description available.`}
        </p>
      </div>

      <div className={`mt-auto w-full flex justify-between items-center pt-3 px-1 border-t ${theme === 'light' ? 'border-gray-200' : 'border-gray-600'}`}>
        <div className={`flex space-x-4 text-sm font-semibold ${secondaryTextColor}`}>
          {/* Stats can be added here */}
        </div>
        <button
          className={`px-4 py-2 text-sm font-bold rounded-full flex items-center transition duration-150 shadow-md ${followBtnClasses}`}
          onClick={() => setIsFollowing(!isFollowing)}
        >
          {isFollowing ? 'Following' : 'Follow'}
        </button>
      </div>
    </div>
  );
}
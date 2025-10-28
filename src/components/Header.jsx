import { useTheme } from "../context/ThemeContext";
import React from 'react';
import { Plus, Sun, Moon } from 'lucide-react';

export default function Header({ onOpenCreateUser }) {
  const { theme, toggleTheme } = useTheme();

  // Dynamic styling for the main header container
  const mainContainerClasses = theme === 'light'
    ? "bg-white text-gray-800 shadow-md"
    : "bg-gray-800 text-white shadow-lg shadow-gray-900/50";

  // Dynamic styling for the Add User button
  const addUserBtnClasses = "flex items-center px-4 py-2 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-colors duration-200 shadow-sm";

  // Dynamic styling for the theme toggle's track
  const toggleTrackStyle = theme === 'light'
    ? "bg-gray-200"
    : "bg-gray-600";

  const toggleBtnClasses =
    "w-14 h-7 rounded-full p-1 transition-all duration-300 relative focus:outline-none";
  const knobClasses =
    "w-5 h-5 rounded-full shadow-md transition-transform duration-300 ease-in-out flex items-center justify-center";
  const knobTransform = theme === 'light' ? 'translate-x-0' : 'translate-x-7';

  // --- ANIMATION CHANGES END ---

  // Knob color now also adapts for contrast
  const knobColor = theme === 'light'
    ? "bg-indigo-500 text-white"
    : "bg-white text-gray-800";

  return (
    <header className="p-8 flex justify-center">
      <div
        className={`w-full max-w-4xl py-3 px-6 flex items-center justify-between rounded-full font-semibold text-lg transition-colors duration-300 ${mainContainerClasses}`}
      >
        <h4 className="whitespace-nowrap mr-auto">Users Dashboard</h4>

        <button
          onClick={onOpenCreateUser}
          className={addUserBtnClasses}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add User
        </button>

        {/* The button is now a `relative` container */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle Theme"
          className={`ml-4 ${toggleBtnClasses} ${toggleTrackStyle}`}
        >
          <div
            className={`${knobClasses} ${knobColor} ${knobTransform} absolute top-1 left-1`}
          >
            {/* Added a subtle rotation effect to the icons for a more polished feel */}
            <div className="transition-transform duration-300 ease-in-out">
              {theme === 'light' ? (
                <Sun className="w-4 h-4 transform rotate-0" />
              ) : (
                <Moon className="w-4 h-4 transform -rotate-90" />
              )}
            </div>
          </div>
        </button>
      </div>
    </header>
  );
}
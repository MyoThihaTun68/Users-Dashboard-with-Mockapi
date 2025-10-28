import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const EditUserForm = ({ isOpen, onClose, onUpdate, user }) => {
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [userprofile, setUserprofile] = useState('');

  // This effect runs when the 'user' prop changes, populating the form
  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setMail(user.mail || '');
      setUserprofile(user.userprofile || '');
    }
  }, [user]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !mail || !userprofile) {
      console.error("All fields are required.");
      return;
    }
    // Pass the user's ID and the updated data back to the App component
    onUpdate(user.id, { name, mail, userprofile });
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
        <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Edit User</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name Input */}
          <div>
            <label htmlFor="edit-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
            <input
              id="edit-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="edit-mail" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input
              id="edit-mail"
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          {/* Profile URL Input */}
          <div>
            <label htmlFor="edit-userprofile" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Image URL</label>
            <input
              id="edit-userprofile"
              type="url"
              value={userprofile}
              onChange={(e) => setUserprofile(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserForm;
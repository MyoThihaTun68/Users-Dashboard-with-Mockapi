import React, { useState } from 'react'; // Don't forget to import React
import { X, Plus } from 'lucide-react'; // Import the icons you're using

// --- 5. Create User Form Modal ---
const CreateUserForm = ({ isOpen, onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [userprofile, setUserprofile] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !mail || !userprofile) {
      console.error("All fields are required.");
      return;
    }

    onCreate({ name, mail, userprofile });

    // Reset form and close modal
    setName('');
    setMail('');
    setUserprofile('');
    onClose();
  };

  return (
    // Backdrop
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300 backdrop-blur-sm">
      {/* Modal Container */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100">
        <div className="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">Create New User</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name Input */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Enter full name"
              required
            />
          </div>

          {/* Mail Input */}
          <div>
            <label htmlFor="mail" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input
              id="mail"
              type="email"
              value={mail}
              onChange={(e) => setMail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="user@example.com"
              required
            />
          </div>

          {/* Profile URL Input */}
          <div>
            <label htmlFor="userprofile" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Image URL</label>
            <input
              id="userprofile"
              type="url"
              value={userprofile}
              onChange={(e) => setUserprofile(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="https://example.com/image.png"
              required
            />
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="flex items-center px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-200 transform active:scale-95"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default CreateUserForm; // Don't forget to export the component
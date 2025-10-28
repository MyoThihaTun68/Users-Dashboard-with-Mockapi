import React, { useState } from 'react';
import axios from "axios";
import { useTheme } from "./context/ThemeContext";

import Header from "./components/Header";
import UserList from "./components/UserList";
import CreateUserForm from "./components/CreateUserForm";
import EditUserForm from "./components/EditUserForm"; // Import the new form

const API_URL = "https://68fb4e3c94ec960660259184.mockapi.io/api/v1/UserCards";

function App() {
  const { theme } = useTheme();

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentUserToEdit, setCurrentUserToEdit] = useState(null);

  // A simple state variable to trigger re-fetches in UserList
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCreateUser = (newUserData) => {
    axios.post(API_URL, newUserData)
      .then(() => {
        setIsCreateModalOpen(false);
        setRefreshKey(oldKey => oldKey + 1); // Trigger a refresh
        alert(`User "${newUserData.name}" created successfully!`);
      })
      .catch((error) => {
        console.error("Error creating user:", error);
        alert("Failed to create user.");
      });
  };

  const handleUpdateUser = (userId, updatedUserData) => {
    axios.put(`${API_URL}/${userId}`, updatedUserData)
      .then(() => {
        setIsEditModalOpen(false);
        setRefreshKey(oldKey => oldKey + 1); // Trigger a refresh
        alert(`User "${updatedUserData.name}" updated successfully!`);
      })
      .catch((error) => {
        console.error("Error updating user:", error);
        alert("Failed to update user.");
      });
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      axios.delete(`${API_URL}/${userId}`)
        .then(() => {
          setRefreshKey(oldKey => oldKey + 1); // Trigger a refresh
          alert("User deleted successfully.");
        })
        .catch((err) => {
          console.error("Error deleting user:", err);
          alert("Failed to delete user.");
        });
    }
  };

  const openEditModal = (user) => {
    setCurrentUserToEdit(user);
    setIsEditModalOpen(true);
  };

  const backgroundClass = theme === "light" ? "bg-gray-100" : "bg-gray-900";

  return (
    <div className={`w-full min-h-screen ${backgroundClass} text-gray-900 dark:text-gray-100 transition-colors duration-300`}>
      <Header onOpenCreateUser={() => setIsCreateModalOpen(true)} />

      <UserList
        onOpenEditModal={openEditModal}
        onDeleteUser={handleDeleteUser}
        refreshKey={refreshKey}
      />

      <CreateUserForm
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateUser}
      />

      <EditUserForm
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onUpdate={handleUpdateUser}
        user={currentUserToEdit}
      />
    </div>
  );
}

export default App;
import React, { useState, useEffect } from "react";
import axios from "axios";
import UserCard from "./UserCard";

const API_URL = "https://68fb4e3c94ec960660259184.mockapi.io/api/v1/UserCards";

export default function UserList({ onOpenEditModal, onDeleteUser, refreshKey }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // This useEffect hook will re-run whenever `refreshKey` changes.
  useEffect(() => {
    setLoading(true);
    axios.get(API_URL)
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => console.error("Error fetching users:", err))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  if (loading) {
    return <p className="text-center mt-10 text-gray-500">Loading users...</p>;
  }

  return (
    <div className="p-4 flex flex-wrap justify-center gap-4">
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onDelete={onDeleteUser}      // Pass the delete handler down
          onEdit={onOpenEditModal}  // Pass the edit handler down
        />
      ))}
    </div>
  );
}
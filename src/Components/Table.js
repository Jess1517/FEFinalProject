import React, { useState } from 'react';

export default function Table({ users, deleteUser, updateUser }) {
  // Track updated values for each user by their id
  const [updatedValues, setUpdatedValues] = useState({});

  const handleInputChange = (id, value) => {
    setUpdatedValues({
      ...updatedValues,
      [id]: value,
    });
  };

  const handleUpdateClick = (user) => {
    const value = updatedValues[user.id];
    if (value) {
      updateUser(user, 'vehicleType', value); // Update Vehicle Type
      setUpdatedValues({ ...updatedValues, [user.id]: '' }); // Clear input
    }
  };

  return (
    <table className="table table-striped">
      <caption>Car Table</caption>
      <thead>
        <tr>
          <th>Vehicle Type</th>
          <th>Vehicle Model</th>
          <th>Vehicle Color</th>
          <th>Update Vehicle Type</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.vehicleType}</td>
            <td>{user.vehicleModel}</td>
            <td>{user.vehicleColor}</td>
            <td>
              <input
                type="text"
                placeholder="New type"
                value={updatedValues[user.id] || ''}
                onChange={(e) => handleInputChange(user.id, e.target.value)}
              />
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => handleUpdateClick(user)}
              >
                Update
              </button>
            </td>
            <td>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteUser(user.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

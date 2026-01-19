import React, { useState, useEffect } from 'react';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      // For now, we'll create mock user data since there's no admin endpoint for users
      // In a real application, you would have an admin endpoint to get all users
      const mockUsers = [
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          createdAt: '2024-01-15T10:30:00Z',
          isActive: true
        },
        {
          _id: '2', 
          name: 'Jane Smith',
          email: 'jane@example.com',
          createdAt: '2024-01-20T14:45:00Z',
          isActive: true
        }
      ];
      
      setUsers(mockUsers);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleUserAction = (userId, action) => {
    // Placeholder for user actions like ban, activate, etc.
    alert(`User ${action} functionality would be implemented here for user ${userId}`);
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen text-xl font-semibold">Loading users...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-xl font-semibold text-red-600">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900 border-b-2 border-blue-500 pb-2">User Management</h1>
      {users.length === 0 ? (
        <p className="text-center text-xl text-gray-600 mt-10">No users found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-xl rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">User ID</th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">Name</th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">Email</th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">Joined Date</th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">Status</th>
                <th className="py-3 px-4 text-left text-sm font-medium uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50 transition duration-150 ease-in-out">
                  <td className="py-4 px-4 whitespace-nowrap text-sm font-medium text-gray-900">{user._id}</td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm text-gray-700">{user.name}</td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm text-gray-700">{user.email}</td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm text-gray-700">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-sm font-medium">
                    <button
                      className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded mr-2 transition duration-150 ease-in-out"
                      onClick={() => handleUserAction(user._id, 'view')}
                    >
                      View
                    </button>
                    <button
                      className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded transition duration-150 ease-in-out"
                      onClick={() => handleUserAction(user._id, 'ban')}
                    >
                      Ban
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Users;
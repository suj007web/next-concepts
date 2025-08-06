import React from 'react'

const AdminDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-gray-600 mb-4">Welcome to the admin dashboard!</p>
      <div className="bg-blue-100 p-4 rounded-lg text-black">
        <h2 className="text-xl font-semibold mb-2">Dashboard Content</h2>
        <p>This is the main dashboard page content.</p>
      </div>
    </div>
  )
}

export default AdminDashboard

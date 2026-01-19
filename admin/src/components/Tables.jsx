import React from 'react'

const Tables = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 w-64 bg-white h-full shadow-lg z-10">
        <div className="p-4">
          <div className="flex items-center">
            <img src="/vite.svg" alt="Logo" className="w-8 h-8 mr-2" />
            <span className="text-lg font-bold">Ecommerce Admin</span>
          </div>
        </div>
        <hr className="my-2" />
        <nav className="px-2">
          <ul className="space-y-1">
            <li>
              <a href="/dashboard" className="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-200 rounded-lg">
                <span className="mr-3">📊</span>
                Dashboard
              </a>
            </li>
            <li>
              <a href="/tables" className="flex items-center px-4 py-3 text-white bg-gray-800 rounded-lg">
                <span className="mr-3">📋</span>
                Tables
              </a>
            </li>
            {/* Add other nav items */}
          </ul>
        </nav>
      </aside>

      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b ml-64 fixed top-0 w-full z-20">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <nav aria-label="breadcrumb">
              <ol className="flex items-center space-x-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-800">Pages</a></li>
                <li className="text-gray-800 font-medium">Tables</li>
              </ol>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="Type here..."
              className="w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Online Builder
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="ml-64 pt-20 p-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">Products Table</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Name</th>
                  <th className="text-left py-2">Price</th>
                  <th className="text-left py-2">Stock</th>
                  <th className="text-left py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2">Product 1</td>
                  <td className="py-2">$100</td>
                  <td className="py-2">50</td>
                  <td className="py-2">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded mr-2">Edit</button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                  </td>
                </tr>
                {/* Add more rows */}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Tables

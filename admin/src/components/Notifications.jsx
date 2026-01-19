import React from 'react'

const Notifications = () => {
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
              <a href="/notifications" className="flex items-center px-4 py-3 text-white bg-gray-800 rounded-lg">
                <span className="mr-3">🔔</span>
                Notifications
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
                <li className="text-gray-800 font-medium">Notifications</li>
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
        <div className="max-w-4xl mx-auto">
          {/* Alerts */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h5 className="text-xl font-bold mb-4">Alerts</h5>
            <div className="space-y-4">
              <div className="bg-blue-500 text-white p-4 rounded-lg relative">
                <span>A simple primary alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-gray-500 text-white p-4 rounded-lg relative">
                <span>A simple secondary alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-green-500 text-white p-4 rounded-lg relative">
                <span>A simple success alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-red-500 text-white p-4 rounded-lg relative">
                <span>A simple danger alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-yellow-500 text-white p-4 rounded-lg relative">
                <span>A simple warning alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-blue-300 text-white p-4 rounded-lg relative">
                <span>A simple info alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-gray-300 text-white p-4 rounded-lg relative">
                <span>A simple light alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
              <div className="bg-gray-800 text-white p-4 rounded-lg relative">
                <span>A simple dark alert with <a href="#" className="underline">an example link</a>. Give it a click if you like.</span>
                <button className="absolute top-2 right-2 text-white">×</button>
              </div>
            </div>
          </div>

          {/* Toast Notifications */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h5 className="text-xl font-bold mb-4">Notifications</h5>
            <p className="text-sm mb-6">Notifications on this page use Toasts from Bootstrap. Read more details <a href="#" className="text-blue-600 hover:underline">here</a>.</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button className="bg-green-500 text-white px-4 py-2 rounded-lg">Success</button>
              <button className="bg-blue-500 text-white px-4 py-2 rounded-lg">Info</button>
              <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg">Warning</button>
              <button className="bg-red-500 text-white px-4 py-2 rounded-lg">Danger</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Notifications

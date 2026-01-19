import React from 'react'

const Icons = () => {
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
              <a href="/icons" className="flex items-center px-4 py-3 text-white bg-gray-800 rounded-lg">
                <span className="mr-3">🎨</span>
                Icons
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
                <li className="text-gray-800 font-medium">Icons</li>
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
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="bg-blue-600 text-white p-4 rounded-t-lg">
              <h6 className="text-lg font-bold">Material Design Icons</h6>
              <p className="mb-0">
                Handcrafted by our friends from{' '}
                <a href="https://fonts.google.com/icons" className="font-bold underline">
                  Google
                </a>
              </p>
            </div>
            <div className="p-6">
              <p className="mb-4">
                Through most of the examples in this dashboard, we have used the default{' '}
                <a href="https://fonts.google.com/icons" className="text-blue-600 hover:underline">
                  Icons for the Material Design
                </a>{' '}
                provided by Google.
              </p>
              <div className="text-center">
                <span className="text-6xl text-gray-800">😊</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Icons

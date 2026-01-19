import React from 'react'

const Typography = () => {
  return (
    <div className="min-h-screen bg-gray-100">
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
              <a href="/typography" className="flex items-center px-4 py-3 text-white bg-gray-800 rounded-lg">
                <span className="mr-3">📝</span>
                Typography
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      <nav className="bg-white shadow-sm border-b ml-64 fixed top-0 w-full z-20">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <nav aria-label="breadcrumb">
              <ol className="flex items-center space-x-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-gray-800">Pages</a></li>
                <li className="text-gray-800 font-medium">Typography</li>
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

      <main className="ml-64 pt-20 p-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">Typography</h3>
          <p className="text-gray-600">Typography styles and examples.</p>
          <div className="mt-4">
            <h1 className="text-4xl font-bold">Heading 1</h1>
            <h2 className="text-3xl font-semibold">Heading 2</h2>
            <p className="text-base">Body text</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Typography

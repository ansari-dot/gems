import React from 'react'

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-200">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b mx-4 my-3 py-2 px-2 rounded-lg">
        <div className="container mx-auto flex items-center justify-between">
          <a href="/" className="text-lg font-bold">Material Dashboard</a>
          <button className="md:hidden">
            <span className="block w-6 h-1 bg-gray-800 mb-1"></span>
            <span className="block w-6 h-1 bg-gray-800 mb-1"></span>
            <span className="block w-6 h-1 bg-gray-800"></span>
          </button>
          <div className="hidden md:flex items-center space-x-4">
            <a href="#components" className="text-gray-700 hover:text-gray-900">Components</a>
            <a href="#blocks" className="text-gray-700 hover:text-gray-900">Blocks</a>
            <a href="#docs" className="text-gray-700 hover:text-gray-900">Docs</a>
            <a href="#pricing" className="text-gray-700 hover:text-gray-900">Pricing & FAQ</a>
            <a href="#" className="btn bg-gray-800 text-white">Buy Now</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to Material Dashboard</h1>
          <p className="text-lg text-gray-600 mb-8">A powerful admin dashboard built with React and Tailwind CSS</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
            Get Started
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto text-center">
          <p className="mb-4">© 2024 Creative Tim. All rights reserved.</p>
          <div className="flex justify-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-white">Terms</a>
            <a href="#" className="text-gray-400 hover:text-white">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Landing

import React from 'react'

const SignUp = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b mx-4 my-4 py-2 px-2 rounded-lg">
        <div className="container mx-auto flex items-center justify-between">
          <a href="/dashboard" className="text-lg font-bold">Material Dashboard 3</a>
          <button className="md:hidden">
            <span className="block w-6 h-1 bg-gray-800 mb-1"></span>
            <span className="block w-6 h-1 bg-gray-800 mb-1"></span>
            <span className="block w-6 h-1 bg-gray-800"></span>
          </button>
          <div className="hidden md:flex items-center space-x-4">
            <a href="/dashboard" className="text-gray-700 hover:text-gray-900">Dashboard</a>
            <a href="/profile" className="text-gray-700 hover:text-gray-900">Profile</a>
            <a href="/sign-up" className="text-gray-700 hover:text-gray-900">Sign Up</a>
            <a href="/sign-in" className="text-gray-700 hover:text-gray-900">Sign In</a>
            <a href="#" className="btn btn-outline-primary">Online Builder</a>
            <a href="#" className="btn bg-gray-800 text-white">Free download</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-screen">
        <section className="py-20">
          <div className="container mx-auto">
            <div className="row relative">
              {/* Background Image Section */}
              <div className="hidden lg:block w-1/2 h-full absolute left-0 top-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg m-3 flex items-center justify-center">
                <div className="text-white text-center">
                  <h2>Welcome to Material Dashboard</h2>
                  <p>Join us to get started</p>
                </div>
              </div>

              {/* Form Section */}
              <div className="w-full lg:w-1/2 ml-auto mr-5">
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <div className="text-center mb-4">
                    <h4 className="font-bold">Sign Up</h4>
                    <p className="text-gray-600">Enter your email and password to register</p>
                  </div>
                  <form>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">Name</label>
                      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">Email</label>
                      <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium mb-2">Password</label>
                      <input type="password" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <div className="flex items-center mb-4">
                      <input type="checkbox" className="mr-2" />
                      <label className="text-sm">
                        I agree the <a href="#" className="text-blue-600 hover:underline">Terms and Conditions</a>
                      </label>
                    </div>
                    <button type="submit" className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900">Sign Up</button>
                  </form>
                  <div className="text-center mt-4">
                    <p className="text-sm">
                      Already have an account? <a href="/sign-in" className="text-blue-600 hover:underline">Sign in</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default SignUp

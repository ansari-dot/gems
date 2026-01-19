import React from 'react'

const SignIn = () => {
  return (
    <div className="min-h-screen bg-gray-200">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b mx-4 my-3 py-2 px-2 rounded-lg">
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
      <main className="min-h-screen bg-cover bg-center" style={{backgroundImage: "url('https://images.unsplash.com/photo-1497294815431-9365093b7331?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')"}}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 container mx-auto py-20">
          <div className="row justify-center">
            <div className="w-full max-w-md mx-auto">
              <div className="bg-white rounded-lg shadow-lg">
                <div className="bg-gray-800 text-white p-4 rounded-t-lg">
                  <h4 className="text-center font-bold">Sign in</h4>
                  <div className="flex justify-center space-x-4 mt-3">
                    <a href="#" className="text-white hover:text-gray-300">
                      <i className="fab fa-facebook"></i>
                    </a>
                    <a href="#" className="text-white hover:text-gray-300">
                      <i className="fab fa-github"></i>
                    </a>
                    <a href="#" className="text-white hover:text-gray-300">
                      <i className="fab fa-google"></i>
                    </a>
                  </div>
                </div>
                <div className="p-6">
                  <form>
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
                      <label className="text-sm">Remember me</label>
                    </div>
                    <button type="submit" className="w-full bg-gray-800 text-white py-2 rounded-lg hover:bg-gray-900">Sign in</button>
                  </form>
                  <p className="text-center mt-4 text-sm">
                    Don't have an account? <a href="/sign-up" className="text-blue-600 hover:underline">Sign up</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <footer className="absolute bottom-2 w-full text-white text-center">
          <p className="text-sm">
            © {new Date().getFullYear()}, made with <i className="fa fa-heart"></i> by{' '}
            <a href="#" className="font-bold">Creative Tim</a> for a better web.
          </p>
        </footer>
      </main>
    </div>
  )
}

export default SignIn

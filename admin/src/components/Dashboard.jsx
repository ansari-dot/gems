import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { adminProduct, adminOrder } from '../api';
import { useAuth } from '../context/AuthContext';
import Products from './Products'
import Orders from './Orders'

const Dashboard = () => {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [theme, setTheme] = useState('light')
  const [analytics, setAnalytics] = useState({
    totalRevenue: 0,
    monthlyGrowth: 0,
    conversionRate: 0,
    avgOrderValue: 0
  })
  const { logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsData = await adminProduct.getProduct()
        const productsArray = productsData?.products || []
        setProducts(productsArray)

        const ordersData = await adminOrder.getAllOrders()
        const ordersArray = ordersData?.orders || []
        setOrders(ordersArray)

        calculateAnalytics(ordersArray, productsArray)
      } catch (error) {
        console.error('Error fetching data:', error)
        setProducts([])
        setOrders([])
        setAnalytics({
          totalRevenue: 0,
          monthlyGrowth: '0',
          conversionRate: '0',
          avgOrderValue: '0.00'
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const calculateAnalytics = (orders, products) => {
    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0)
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0
    const conversionRate = Math.random() * 5 + 2 // Mock conversion rate
    const monthlyGrowth = Math.random() * 20 + 5 // Mock growth rate

    setAnalytics({
      totalRevenue,
      monthlyGrowth: monthlyGrowth.toFixed(1),
      conversionRate: conversionRate.toFixed(1),
      avgOrderValue: avgOrderValue.toFixed(2)
    })
  }

  const toggleTheme = (newTheme) => {
    setTheme(newTheme)
  }

  if (loading) {
    return <div className="ml-64 p-8">Loading...</div>
  }

  const salesData = [
    { name: 'Jan', sales: 4000, orders: 240, revenue: 12000 },
    { name: 'Feb', sales: 3000, orders: 139, revenue: 9000 },
    { name: 'Mar', sales: 2000, orders: 980, revenue: 15000 },
    { name: 'Apr', sales: 2780, orders: 390, revenue: 18000 },
    { name: 'May', sales: 1890, orders: 480, revenue: 22000 },
    { name: 'Jun', sales: 2390, orders: 380, revenue: 25000 },
  ]

  const trafficData = [
    { name: 'Desktop', value: 400, color: '#8884d8' },
    { name: 'Mobile', value: 300, color: '#82ca9d' },
    { name: 'Tablet', value: 300, color: '#ffc658' },
    { name: 'Other', value: 200, color: '#ff7c7c' },
  ]

  const categoryData = products.reduce((acc, product) => {
    const category = product.category || 'Other'
    acc[category] = (acc[category] || 0) + 1
    return acc
  }, {})

  const categoryChartData = Object.entries(categoryData).map(([name, value]) => ({
    name,
    value,
    color: `hsl(${Math.random() * 360}, 70%, 50%)`
  }))

  const orderStatusData = orders.reduce((acc, order) => {
    const status = order.status || 'pending'
    acc[status] = (acc[status] || 0) + 1
    return acc
  }, {})

  const orderStatusChartData = Object.entries(orderStatusData).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value,
    color: name === 'completed' ? '#10b981' : name === 'pending' ? '#f59e0b' : '#ef4444'
  }))

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100'} transition-colors`}>
        <aside className={`fixed left-0 top-0 w-64 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} h-full shadow-lg z-10`}>
          <div className="p-4">
            <div className="flex items-center">
              <img src="/vite.svg" alt="Logo" className="w-8 h-8 mr-2" />
              <span className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`}>Ecommerce Admin</span>
            </div>
          </div>
          <hr className="my-2" />
          <nav className="px-2">
            <ul className="space-y-1">
              <li>
                <Link to="/admin" className={`flex items-center px-4 py-3 text-white ${theme === 'dark' ? 'bg-blue-800' : 'bg-blue-600'} rounded-lg`}>
                  <span className="mr-3">📊</span>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin/products" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">📦</span>
                  Products
                </Link>
              </li>
              <li>
                <Link to="/admin/orders" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">🛒</span>
                  Orders
                </Link>
              </li>
              <li>
                <Link to="/admin/users" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">👥</span>
                  Users
                </Link>
              </li>
              <li>
                <Link to="/admin/analytics" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">📈</span>
                  Analytics
                </Link>
              </li>
              <li className="mt-6">
                <h6 className={`px-4 text-xs font-semibold ${theme === 'dark' ? 'text-gray-500' : 'text-gray-500'} uppercase`}>Account</h6>
              </li>
              <li>
                <Link to="/admin/profile" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">👤</span>
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/signin" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">🔑</span>
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/signup" className={`flex items-center px-4 py-3 ${theme === 'dark' ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-200'} rounded-lg`}>
                  <span className="mr-3">📝</span>
                  Sign Up
                </Link>
              </li>
            </ul>
          </nav>
        </aside>

        <nav className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-sm border-b ml-64 fixed top-0 w-full z-20`}>
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center">
              <nav aria-label="breadcrumb">
                <ol className={`flex items-center space-x-2 text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  <li><Link to="/" className={`hover:${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Pages</Link></li>
                  <li className={`${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'} font-medium`}>Dashboard</li>
                </ol>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Type here..."
                className={`w-64 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${theme === 'dark' ? 'bg-gray-700 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}
              />
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Online Builder
              </button>
              <button onClick={() => toggleTheme('dark')} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                🌙 Dark
              </button>
              <button onClick={() => toggleTheme('light')} className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
                ☀️ Bright
              </button>
              <button onClick={() => { logout(); navigate('/admin/login', { replace: true }); }} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700">
                🚪 Logout
              </button>
            </div>
          </div>
        </nav>

        <main className="ml-64 pt-20 p-8">
          <Routes>
            <Route path="/" element={
              <>
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8`}>
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg border-l-4 border-blue-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Products</h3>
                        <p className="text-3xl font-bold text-blue-600">{products.length}</p>
                      </div>
                      <div className="text-blue-500 text-2xl">📦</div>
                    </div>
                    <div className="mt-2">
                      <span className="text-green-500 text-sm">+12% from last month</span>
                    </div>
                  </div>
                  
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg border-l-4 border-green-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Orders</h3>
                        <p className="text-3xl font-bold text-green-600">{orders.length}</p>
                      </div>
                      <div className="text-green-500 text-2xl">🛒</div>
                    </div>
                    <div className="mt-2">
                      <span className="text-green-500 text-sm">+{analytics.monthlyGrowth}% from last month</span>
                    </div>
                  </div>
                  
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg border-l-4 border-purple-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Revenue</h3>
                        <p className="text-3xl font-bold text-purple-600">${analytics.totalRevenue.toLocaleString()}</p>
                      </div>
                      <div className="text-purple-500 text-2xl">💰</div>
                    </div>
                    <div className="mt-2">
                      <span className="text-green-500 text-sm">+8.2% from last month</span>
                    </div>
                  </div>
                  
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg border-l-4 border-orange-500`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Total Users</h3>
                        <p className="text-3xl font-bold text-orange-600">0</p>
                      </div>
                      <div className="text-orange-500 text-2xl">👥</div>
                    </div>
                    <div className="mt-2">
                      <span className="text-green-500 text-sm">+0% from last month</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Sales Overview</h3>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 text-xs bg-blue-100 text-blue-800 rounded">Week</button>
                        <button className="px-3 py-1 text-xs bg-gray-100 text-gray-800 rounded">Month</button>
                        <button className="px-3 py-1 text-xs bg-gray-100 text-gray-800 rounded">Year</button>
                      </div>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <AreaChart data={salesData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                        <XAxis dataKey="name" stroke={theme === 'dark' ? '#d1d5db' : '#6b7280'} />
                        <YAxis stroke={theme === 'dark' ? '#d1d5db' : '#6b7280'} />
                        <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#374151' : '#ffffff', color: theme === 'dark' ? '#ffffff' : '#000000' }} />
                        <Legend />
                        <Area type="monotone" dataKey="revenue" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                        <Area type="monotone" dataKey="sales" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Traffic Sources</h3>
                      <button className="text-blue-600 text-sm hover:underline">View Details</button>
                    </div>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={trafficData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent, value }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {trafficData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value} visits`, 'Traffic']} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <h3 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Product Categories</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={categoryChartData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {categoryChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <h3 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Order Status</h3>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={orderStatusChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                        <XAxis dataKey="name" stroke={theme === 'dark' ? '#d1d5db' : '#6b7280'} />
                        <YAxis stroke={theme === 'dark' ? '#d1d5db' : '#6b7280'} />
                        <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#374151' : '#ffffff', color: theme === 'dark' ? '#ffffff' : '#000000' }} />
                        <Bar dataKey="value" fill="#10b981" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <h3 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Key Metrics</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Conversion Rate</span>
                        <span className="font-semibold text-blue-600">{analytics.conversionRate}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Avg Order Value</span>
                        <span className="font-semibold text-green-600">${analytics.avgOrderValue}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Monthly Growth</span>
                        <span className="font-semibold text-purple-600">+{analytics.monthlyGrowth}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Customer Retention</span>
                        <span className="font-semibold text-orange-600">85%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className={`text-lg font-bold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Recent Orders</h3>
                      <Link to="/orders" className="text-blue-600 text-sm hover:underline">View All</Link>
                    </div>
                    <div className="space-y-3">
                      {orders.slice(0, 5).map((order) => (
                        <div key={order._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center">
                            <span className="text-green-500 mr-3">🛒</span>
                            <div>
                              <p className="text-sm font-semibold">Order #{order._id.slice(-6)}</p>
                              <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold">${order.totalAmount}</p>
                            <span className={`text-xs px-2 py-1 rounded ${
                              order.status === 'completed' ? 'bg-green-100 text-green-800' :
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                    <h3 className={`text-lg font-bold mb-4 ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <Link to="/products" className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                        <div className="text-blue-600 text-2xl mb-2">📦</div>
                        <h4 className="font-semibold text-blue-800">Add Product</h4>
                        <p className="text-xs text-blue-600">Create new product</p>
                      </Link>
                      <Link to="/orders" className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                        <div className="text-green-600 text-2xl mb-2">🛒</div>
                        <h4 className="font-semibold text-green-800">View Orders</h4>
                        <p className="text-xs text-green-600">Manage orders</p>
                      </Link>
                      <Link to="/users" className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                        <div className="text-purple-600 text-2xl mb-2">👥</div>
                        <h4 className="font-semibold text-purple-800">Manage Users</h4>
                        <p className="text-xs text-purple-600">User management</p>
                      </Link>
                      <Link to="/profile" className="p-4 bg-orange-50 rounded-lg hover:bg-orange-100 transition-colors">
                        <div className="text-orange-600 text-2xl mb-2">⚙️</div>
                        <h4 className="font-semibold text-orange-800">Settings</h4>
                        <p className="text-xs text-orange-600">Admin settings</p>
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            } />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Orders />} />
            <Route path="analytics" element={
              <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} p-6 rounded-lg shadow-lg`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={`text-xl font-bold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>Analytics Overview</h3>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-xs bg-blue-100 text-blue-800 rounded">Export</button>
                    <button className="px-3 py-1 text-xs bg-gray-100 text-gray-800 rounded">Refresh</button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{analytics.conversionRate}%</div>
                    <div className="text-sm text-gray-600">Conversion Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">${analytics.avgOrderValue}</div>
                    <div className="text-sm text-gray-600">Avg Order Value</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">+{analytics.monthlyGrowth}%</div>
                    <div className="text-sm text-gray-600">Monthly Growth</div>
                  </div>
                </div>
              </div>
            } />
          </Routes>
        </main>
      </div>
  )
}

export default Dashboard

import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/userSlice';
import { clearCart } from '../store/slices/cartSlice';
import { useNavigate } from 'react-router-dom';
import { User, Mail, ShoppingBag, LogOut, MapPin, Phone, UserCircle, Edit3, Lock, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import { userAPI, orderAPI } from '../api';

export const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const cartItems = useSelector((state) => state.cart.items);
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        console.log('Fetching user profile...');
        const response = await userAPI.getProfile();
        console.log('Profile response:', response);
        console.log('User data from response:', response.user);
        
        if (response.user) {
          setUserData(response.user);
        } else {
          console.warn('No user data in response, falling back to Redux user data');
          setUserData(user.user);
        }
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
        console.log('Falling back to Redux user data due to error');
        setUserData(user.user);
      } finally {
        setLoading(false);
      }
    };

    if (user.isLoggedIn) {
      fetchUserProfile();
    }
  }, [user.isLoggedIn]);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setOrdersLoading(true);
        const res = await orderAPI.getMyOrders();
        setOrders(res.orders || []);
      } catch (e) {
        setOrders([]);
      } finally {
        setOrdersLoading(false);
      }
    };
    if (user.isLoggedIn) loadOrders();
  }, [user.isLoggedIn]);

  const handleLogout = async () => {
    try {
      await userAPI.logout();
      dispatch(logout());
      dispatch(clearCart()); // Clear cart on logout
      // Clear token from localStorage
      localStorage.removeItem('token');
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (!user.isLoggedIn) {
    navigate('/login');
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <User className="w-8 h-8 text-white" />
          </div>
          <p className="text-white text-lg">Loading your profile...</p>
        </div>
      </div>
    );
  }

  // Debug section to see what data is available
  console.log('Profile render - userData:', userData);
  console.log('Profile render - Redux user:', user);
  console.log('Profile render - userData available fields:', userData ? Object.keys(userData) : 'No userData');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 mb-8 border border-white/20">
          <div className="flex flex-col md:flex-row items-center mb-8">
            <div className="relative mb-6 md:mb-0 md:mr-8">
              <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-2xl">
                <UserCircle className="w-16 h-16 text-white" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-white/20"></div>
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl font-bold text-white mb-2">
                {userData?.firstname || user.user?.firstname} {userData?.lastname || user.user?.lastname}
              </h1>
              <p className="text-gray-300 text-lg mb-2">{userData?.email || user.user?.email}</p>
              <p className="text-purple-300 text-sm">@{userData?.username || user.user?.username}</p>
              {!userData && user.user && (
                <p className="text-yellow-400 text-xs mt-2">⚠️ Showing cached data - Profile API call failed</p>
              )}
            </div>
            <div className="flex gap-3 mt-6 md:mt-0">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                <Edit3 className="w-4 h-4" />
                Edit Profile
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <ShoppingBag className="w-6 h-6 text-purple-400" />
              </div>
              <p className="text-2xl font-bold text-white">{cartItems.length}</p>
              <p className="text-gray-400 text-sm">Cart Items</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-blue-400" />
              </div>
              <p className="text-green-400 font-semibold">Verified</p>
              <p className="text-gray-400 text-sm">Email Status</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-6 h-6 text-green-400" />
              </div>
              <p className="text-white font-semibold capitalize">{(userData || user.user)?.role || 'User'}</p>
              <p className="text-gray-400 text-sm">Account Type</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4 text-center">
              <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Bell className="w-6 h-6 text-pink-400" />
              </div>
              <p className="text-white font-semibold">Active</p>
              <p className="text-gray-400 text-sm">Account Status</p>
            </div>
          </div>

          {/* My Orders (recent) */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white">My Orders</h3>
              <button onClick={() => navigate('/orders')} className="text-purple-300 hover:text-white text-sm">View all</button>
            </div>
            {ordersLoading ? (
              <div className="text-gray-300 text-sm">Loading...</div>
            ) : orders.length === 0 ? (
              <div className="text-gray-300 text-sm">No orders yet.</div>
            ) : (
              <div className="space-y-3">
                {orders.slice(0,5).map((o) => (
                  <div key={o._id} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                    <div className="text-sm text-gray-200">
                      <div className="font-semibold text-white">#{o._id}</div>
                      <div className="text-xs text-gray-400">{new Date(o.createdAt).toLocaleDateString()} • ${o.totalAmount?.toFixed ? o.totalAmount.toFixed(2) : o.totalAmount}</div>
                    </div>
                    <div className="text-xs">
                      <span className={`px-2 py-1 rounded-full ${o.status==='delivered'?'bg-green-500/20 text-green-300':o.status==='shipped'?'bg-blue-500/20 text-blue-300':o.status==='confirmed'?'bg-yellow-500/20 text-yellow-300':o.status==='cancelled'?'bg-red-500/20 text-red-300':'bg-gray-500/20 text-gray-300'}`}>{o.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Personal Information */}
          <div className="lg:col-span-2">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 mb-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <UserCircle className="w-8 h-8 text-purple-400" />
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">First Name</label>
                  <p className="text-white text-lg font-semibold">{userData?.firstname}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Last Name</label>
                  <p className="text-white text-lg font-semibold">{userData?.lastname}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Username</label>
                  <p className="text-white text-lg font-semibold">@{userData?.username}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Gender</label>
                  <p className="text-white text-lg font-semibold capitalize">{userData?.gender}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Email Address</label>
                  <p className="text-white text-lg font-semibold">{userData?.email}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Phone Number</label>
                  <p className="text-white text-lg font-semibold">{userData?.phone || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Emergency Contact</label>
                  <p className="text-white text-lg font-semibold">{userData?.emergencyNumber || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Member Since</label>
                  <p className="text-white text-lg font-semibold">March 2024</p>
                </div>
              </div>
            </div>

            {/* Address Information */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <MapPin className="w-8 h-8 text-blue-400" />
                Address Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Postal Address</label>
                  <p className="text-white text-lg font-semibold">{userData?.postalAddress || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">City</label>
                  <p className="text-white text-lg font-semibold">{userData?.city || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">State</label>
                  <p className="text-white text-lg font-semibold">{userData?.state || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">Country</label>
                  <p className="text-white text-lg font-semibold">{userData?.country || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <label className="text-gray-300 text-sm">ZIP Code</label>
                  <p className="text-white text-lg font-semibold">{userData?.zip || 'Not provided'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/orders')}
                  className="w-full bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-lg transition-all duration-300 flex items-center gap-3"
                >
                  <ShoppingBag className="w-5 h-5" />
                  My Orders
                </button>
                <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-3">
                  <Edit3 className="w-5 h-5" />
                  Edit Profile
                </button>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-lg transition-all duration-300 flex items-center gap-3">
                  <Lock className="w-5 h-5" />
                  Change Password
                </button>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-lg transition-all duration-300 flex items-center gap-3">
                  <Bell className="w-5 h-5" />
                  Notifications
                </button>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white py-3 px-4 rounded-lg transition-all duration-300 flex items-center gap-3">
                  <MapPin className="w-5 h-5" />
                  Manage Addresses
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

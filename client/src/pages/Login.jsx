import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../store/slices/userSlice';
import { setCartFromBackend, clearCart } from '../store/slices/cartSlice';
import { userAPI, cartAPI } from '../api';

export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    
    try {
      const response = await userAPI.login({
        email: formData.email,
        password: formData.password,
      });
      
      if (response.token) {
        localStorage.setItem('token', response.token);
        console.log('Token stored in localStorage:', response.token);
      }
      
      dispatch(login(response.user));
      
      try {
        const cartResponse = await cartAPI.getCart();
        console.log('Loaded cart after login:', cartResponse);
        console.log('Cart data:', cartResponse.cart);
        console.log('Cart products:', cartResponse.cart?.products);
        
        const localCartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        console.log('Local cart items before login:', localCartItems);
        
        if (cartResponse.cart && cartResponse.cart.products && cartResponse.cart.products.length > 0) {
          console.log('Found cart items after login, converting format...');
          const backendItems = cartResponse.cart.products.map(item => {
            console.log('Processing cart item:', item);
            const imageUrl = item.product.image ? `http://localhost:5000/uploads/products/${item.product.image}` : '';
            return {
              id: item.product._id || item.product,
              name: item.product.name,
              price: item.product.price,
              quantity: item.quantity,
              image: imageUrl,
            };
          });
          
          const mergedItems = [...backendItems];
          
          localCartItems.forEach(localItem => {
            const existsInBackend = mergedItems.some(backendItem => backendItem.id === localItem.id);
            if (!existsInBackend) {
              mergedItems.push(localItem);
              console.log('Adding local item to merged cart:', localItem);
            } else {
              console.log('Item already exists in backend cart:', localItem.id);
            }
          });
          
          console.log('Merged cart items:', mergedItems);
          dispatch(setCartFromBackend(mergedItems));
          console.log('Merged cart set in Redux store after login');
          
          try {
            console.log('Syncing merged cart to backend...');
            for (const localItem of localCartItems) {
              const existsInBackend = backendItems.some(backendItem => backendItem.id === localItem.id);
              if (!existsInBackend) {
                await cartAPI.addToCart(localItem.id, localItem.quantity);
                console.log('Synced local item to backend:', localItem);
              }
            }
          } catch (syncError) {
          }
          
        } else {
          console.log('No backend cart items found after login');
          if (localCartItems.length > 0) {
            console.log('Using local cart items and syncing to backend...');
            dispatch(setCartFromBackend(localCartItems));
            
            try {
              for (const localItem of localCartItems) {
                await cartAPI.addToCart(localItem.id, localItem.quantity);
              }
            } catch (syncError) {
            }
          } else {
            dispatch(clearCart());
          }
        }
      } catch (cartError) {
      }
      
      navigate('/');
    } catch (error) {
      setError(error.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError('');
  };

  return (
    <div className="min-h-screen bg-[#0b0d10] flex items-center justify-center py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white/5 rounded-full blur-2xl animate-spin" style={{animationDuration: '20s'}}></div>
      </div>
      
      <div className="max-w-md w-full relative z-10">
        <div className="bg-[#0f1317]/60 backdrop-blur-md rounded-3xl shadow-2xl border border-zinc-800/40 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300">
          <div className="text-center py-8 bg-[#0f1317]/80 relative overflow-hidden">
            <div className="absolute inset-0 bg-[#0f1317]/60 animate-pulse"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-400 text-lg">
                Sign in to your T-shirt account
              </p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 text-red-300 text-center">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                placeholder="your.email@example.com"
              />
            </div>
            
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                placeholder="Enter your password"
              />
            </div>
            
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="form-checkbox bg-[#0f1317]/60 border-zinc-700/50 text-white rounded" />
                <span className="ml-2 text-gray-300 text-sm">Remember me</span>
              </label>
              <a href="#" className="text-white hover:text-gray-300 text-sm transition-colors">
                Forgot password?
              </a>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white hover:bg-gray-200 disabled:bg-gray-600 text-black py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="text-center py-6 bg-[#0f1317]/40">
            <p className="text-gray-300">
              Don't have an account?{' '}
              <Link 
                to="/register" 
                className="text-white hover:text-gray-300 font-semibold transition-colors"
              >
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

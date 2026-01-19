import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userAPI } from '../api';

export const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstname: '',
    lastname: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    city: '',
    state: '',
    country: '',
    zip: '',
    phone: '',
    emergencyNumber: '',
    postalAddress: '',
    gender: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (formData.password.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }

    if (!formData.gender) {
      alert('Please select your gender!');
      return;
    }

    setLoading(true);

    try {
      const response = await userAPI.register({
        firstname: formData.firstname,
        lastname: formData.lastname,
        username: formData.username,
        email: formData.email,
        password: formData.password,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        zip: formData.zip,
        phone: formData.phone,
        emergencyNumber: formData.emergencyNumber,
        postalAddress: formData.postalAddress,
        gender: formData.gender,
      });

      if (response.message === 'User created successfully') {
        alert('Registration successful! Please login to continue.');
        navigate('/login');
      } else {
        alert(response.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      alert(error.message || 'Registration failed. Please try again.');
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
  };

  return (
    <div className="min-h-screen bg-[#0b0d10] flex items-center justify-center py-12 px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white/5 rounded-full blur-2xl animate-spin" style={{animationDuration: '20s'}}></div>
      </div>
      
      <div className="max-w-4xl w-full relative z-10">
        <div className="bg-[#0f1317]/60 backdrop-blur-md rounded-3xl shadow-2xl border border-zinc-800/40 overflow-hidden transform hover:scale-[1.01] transition-transform duration-300">
          <div className="text-center py-8 bg-[#0f1317]/80 relative overflow-hidden">
            <div className="absolute inset-0 bg-[#0f1317]/60 animate-pulse"></div>
            <h1 className="text-4xl font-bold text-white mb-2 relative z-10">
              Create Your Account
            </h1>
            <p className="text-gray-400 text-lg relative z-10">
              Join our premium T-shirt community
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Personal Information Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstname"
                  value={formData.firstname}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="Enter your first name"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastname"
                  value={formData.lastname}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="Enter your last name"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="Choose a unique username"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  Gender *
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                >
                  <option value="" className="bg-[#0f1317]">Select Gender</option>
                  <option value="male" className="bg-[#0f1317]">Male</option>
                  <option value="female" className="bg-[#0f1317]">Female</option>
                  <option value="other" className="bg-[#0f1317]">Other</option>
                </select>
              </div>
            </div>

            {/* Contact Information */}
            <div className="border-t border-zinc-700/50 pt-6">
              <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black text-sm mr-3">2</span>
                Contact Information
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Emergency Contact Number *
              </label>
              <input
                type="tel"
                name="emergencyNumber"
                value={formData.emergencyNumber}
                onChange={handleChange}
                required
                className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                placeholder="+1 (555) 987-6543"
              />
            </div>

            {/* Address Information */}
            <div className="border-t border-zinc-700/50 pt-6">
              <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black text-sm mr-3">3</span>
                Address Details
              </h3>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Postal Address *
              </label>
              <textarea
                name="postalAddress"
                value={formData.postalAddress}
                onChange={handleChange}
                required
                rows="3"
                className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all resize-none"
                placeholder="Enter your complete postal address"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="Your city"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  State/Province *
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="Your state"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  ZIP/Postal Code *
                </label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="12345"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                Country *
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                placeholder="Your country"
              />
            </div>

            {/* Security Information */}
            <div className="border-t border-zinc-700/50 pt-6">
              <h3 className="text-white text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black text-sm mr-3">4</span>
                Security Details
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  placeholder="Minimum 6 characters"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-semibold mb-2">
                  Confirm Password *
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#0f1317]/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white focus:ring-2 focus:ring-white/20 transition-all"
                  placeholder="Confirm your password"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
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
                    Creating Account...
                  </span>
                ) : (
                  'Create Account'
                )}
              </button>
            </div>
          </form>

          <div className="text-center py-6 bg-[#0f1317]/40">
            <p className="text-gray-300">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="text-white hover:text-gray-300 font-semibold transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

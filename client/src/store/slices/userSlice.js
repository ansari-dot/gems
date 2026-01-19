import { createSlice } from '@reduxjs/toolkit';
import { isTokenValid, getUserFromToken } from '../../utils/auth.js';

// Initialize auth state based on token validity
const initializeAuthState = () => {
  if (isTokenValid()) {
    const userData = getUserFromToken();
    return {
      isLoggedIn: true,
      name: '', // Will be set when user data is fetched
      email: userData?.email || '',
      user: userData
    };
  }
  return {
    isLoggedIn: false,
    name: '',
    email: '',
    user: null,
  };
};

const initialState = initializeAuthState();

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      // For backward compatibility
      state.name = `${action.payload.firstname} ${action.payload.lastname}`.trim();
      state.email = action.payload.email;
    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.name = '';
      state.email = '';
      state.user = null;
      // Clear auth data from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('cartItems');
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;

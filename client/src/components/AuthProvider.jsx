import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/slices/userSlice';
import { handleAuthChange } from '../store/slices/cartSlice';
import { isTokenValid } from '../utils/auth';

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  useEffect(() => {
    // Check token validity periodically
    const checkTokenValidity = () => {
      if (isLoggedIn && !isTokenValid()) {
        console.log('Token expired, logging out...');
        dispatch(logout());
        dispatch(handleAuthChange({ isAuthenticated: false }));
      }
    };

    // Check on mount
    checkTokenValidity();

    // Set up periodic checks (every 30 seconds)
    const interval = setInterval(checkTokenValidity, 30000);

    // Listen for auth events
    const handleAuthEvent = (event) => {
      if (event.type === 'auth:logout') {
        dispatch(logout());
        dispatch(handleAuthChange({ isAuthenticated: false }));
      }
    };

    window.addEventListener('auth:logout', handleAuthEvent);

    return () => {
      clearInterval(interval);
      window.removeEventListener('auth:logout', handleAuthEvent);
    };
  }, [dispatch, isLoggedIn]);

  useEffect(() => {
    // Sync cart with authentication state
    dispatch(handleAuthChange({ isAuthenticated: isLoggedIn }));
  }, [dispatch, isLoggedIn]);

  return children;
};
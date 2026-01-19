import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { isTokenValid } from '../utils/auth.js';

export const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  useEffect(() => {
    // Check if token is valid on mount
    if (!isTokenValid() || !isLoggedIn) {
      localStorage.removeItem('token');
      localStorage.removeItem('cartItems');
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn || !isTokenValid()) {
    return null; // or a loading spinner
  }

  return children;
};
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Contact } from './pages/Contact';
import { Cart } from './pages/Cart';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { useEffect } from 'react';
import { AuthProvider } from './components/AuthProvider';
import { isTokenValid } from './utils/auth.js';
import { Success } from './pages/Success';
import { Cancel } from './pages/Cancel';
import { Notify } from './pages/Notify';
import { Orders } from './pages/Orders';

const AppContent = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    const tokenValid = isTokenValid();
    console.log('App initialization - Token valid:', tokenValid);
    
    if (!tokenValid) {
      localStorage.removeItem('token');
      localStorage.removeItem('cartItems');
    }
    
    const handleAuthLogout = () => {
      console.log('Auth logout event received');
      navigate('/login');
    };
    
    window.addEventListener('auth:logout', handleAuthLogout);
    
    return () => {
      window.removeEventListener('auth:logout', handleAuthLogout);
    };
  }, [navigate]);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-neutral-100">
        <Header />
        <main className="w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/orders" element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            } />
            <Route path="/success" element={<Success />} />
            <Route path="/cancel" element={<Cancel />} />
            <Route path="/notify" element={<Notify />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </AuthProvider>
  );
};

export const App = () => {
  return (
    <Provider store={store}>
      <Router 
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <AppContent />
      </Router>
    </Provider>
  );
};

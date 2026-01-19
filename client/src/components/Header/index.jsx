import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, User } from 'lucide-react';

export const Header = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const userName = useSelector((state) => state.user.username);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0d0d12]/95 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="https://c.animaapp.com/mgxlktfvbyn9qm/assets/FdKdCvkjSo8NmxqjJH7eYE.png"
              alt="Logo"
              className="h-12 w-12 object-cover"
            />
            <span className="text-white text-2xl font-dm_serif_display">
              Karakoram Store
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-stone-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/about" className="text-stone-300 hover:text-white transition-colors">
              About
            </Link>
            <Link to="/products" className="text-stone-300 hover:text-white transition-colors">
              Products
            </Link>
            <Link to="/contact" className="text-stone-300 hover:text-white transition-colors">
              Contact
            </Link>
            {isLoggedIn && (
              <Link to="/cart" className="text-stone-300 hover:text-white transition-colors relative">
                <ShoppingCart size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            {isLoggedIn ? (
              <Link to="/profile" className="text-stone-300 hover:text-white transition-colors flex items-center gap-2">
                <User size={24} />
                <span className="text-sm">{userName}</span>
              </Link>
            ) : (
              <Link to="/login" className="bg-white text-[#0d0d12] px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Login
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

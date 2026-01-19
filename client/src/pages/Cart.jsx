import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import { 
  removeFromCart, 
  updateQuantity, 
  clearCart, 
  updateCartQuantityAsync, 
  removeFromCartAsync,
  clearCartAsync 
} from '../store/slices/cartSlice';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { paymentAPI, userAPI } from '../api';
export const Cart = () => {
  const Navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);

  const [ship, setShip] = useState({
    shippingName: '',
    shippingPhone: '',
    shippingAddressLine1: '',
    shippingAddressLine2: '',
    shippingCity: '',
    shippingState: '',
    shippingPostalCode: '',
    shippingCountry: '',
  });

  useEffect(() => {
    const load = async () => {
      try {
        const profile = await userAPI.getProfile();
        const u = profile?.user || profile; // handle either shape
        setShip((s) => ({
          ...s,
          shippingName: `${u?.firstname || ''} ${u?.lastname || ''}`.trim(),
          shippingPhone: u?.phone || '',
          shippingAddressLine1: u?.postalAddress || '',
          shippingCity: u?.city || '',
          shippingState: u?.state || '',
          shippingPostalCode: u?.zip || '',
          shippingCountry: u?.country || '',
        }));
      } catch {}
    };
    load();
  }, []);

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity > 0) {
      // Update local state immediately for better UX
      dispatch(updateQuantity({ id, quantity }));
      
      // Sync with backend
      const isIncrease = quantity > (items.find(item => item.id === id)?.quantity || 0);
      dispatch(updateCartQuantityAsync({ productId: id, quantity, isIncrease }));
    }
  };

  const handleRemove = (id) => {
    // Update local state immediately for better UX
    dispatch(removeFromCart(id));
    
    // Sync with backend
    dispatch(removeFromCartAsync(id));
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      // Update local state immediately for better UX
      dispatch(clearCart());
      
      // Sync with backend
      dispatch(clearCartAsync());
    }
  };

const handleProceedToCheckout = async () => {
  try {
    // Initiate payment on backend to create pending order with shipping
    const { processUrl, fields } = await paymentAPI.initiatePayfast({
      ...ship,
      shippingAddress: ship.shippingAddressLine1,
    });

    // Build and submit PayFast form
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = processUrl;

    Object.entries(fields).forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  } catch (err) {
    console.error('Checkout initiation failed', err);
    alert(err.message || 'Failed to start checkout');
  }
};

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#0d0d12] pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-white text-4xl italic font-semibold font-nunito mb-4">
            Your Cart is Empty
          </h1>
          <p className="text-neutral-400 mb-8">Add some beautiful gemstones to your cart!</p>
          <Link
            to="/products"
            className="bg-white text-[#0d0d12] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-white text-5xl italic font-semibold font-nunito">
            Shopping Cart
          </h1>
          <button
            onClick={handleClearCart}
            className="text-red-400 hover:text-red-300 transition-colors"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-[#1b2024] border border-zinc-800 rounded-lg p-6 flex items-center gap-6"
              >
                <img
                  src={item.image || 'https://via.placeholder.com/150x150?text=No+Image'}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/150x150?text=No+Image';
                  }}
                />
                <div className="flex-1">
                  <h3 className="text-white text-xl font-semibold mb-2">{item.name}</h3>
                  <p className="text-neutral-400">${item.price}</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    className="bg-[#0d0d12] p-2 rounded-lg hover:bg-[#252a2e] transition-colors"
                  >
                    <Minus className="text-white" size={16} />
                  </button>
                  <span className="text-white font-semibold w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    className="bg-[#0d0d12] p-2 rounded-lg hover:bg-[#252a2e] transition-colors"
                  >
                    <Plus className="text-white" size={16} />
                  </button>
                </div>
                <div className="text-white font-bold text-xl">
                  ${item.price * item.quantity}
                </div>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-8 sticky top-24">
              <h2 className="text-white text-2xl font-semibold mb-6">Order Summary</h2>
              <div className="mb-6">
                <div className="text-white font-semibold mb-3">Shipping Details</div>
                <div className="grid grid-cols-1 gap-3">
                  <input value={ship.shippingName} onChange={(e)=>setShip({...ship, shippingName:e.target.value})} placeholder="Full name" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                  <input value={ship.shippingPhone} onChange={(e)=>setShip({...ship, shippingPhone:e.target.value})} placeholder="Phone" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                  <input value={ship.shippingAddressLine1} onChange={(e)=>setShip({...ship, shippingAddressLine1:e.target.value})} placeholder="Address line 1" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                  <input value={ship.shippingAddressLine2} onChange={(e)=>setShip({...ship, shippingAddressLine2:e.target.value})} placeholder="Address line 2 (optional)" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                  <div className="grid grid-cols-2 gap-3">
                    <input value={ship.shippingCity} onChange={(e)=>setShip({...ship, shippingCity:e.target.value})} placeholder="City" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                    <input value={ship.shippingState} onChange={(e)=>setShip({...ship, shippingState:e.target.value})} placeholder="State" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input value={ship.shippingPostalCode} onChange={(e)=>setShip({...ship, shippingPostalCode:e.target.value})} placeholder="Postal / ZIP" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                    <input value={ship.shippingCountry} onChange={(e)=>setShip({...ship, shippingCountry:e.target.value})} placeholder="Country" className="bg-[#0d0d12] text-white px-3 py-2 rounded border border-zinc-700" />
                  </div>
                </div>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-neutral-300">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="border-t border-zinc-700 pt-4 flex justify-between text-white text-xl font-bold">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-white text-[#0d0d12] py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors mb-4" onClick={handleProceedToCheckout}>
                Proceed to Checkout
              </button>
              <Link
                to="/products"
                className="block text-center text-neutral-400 hover:text-white transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

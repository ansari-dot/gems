import { Link, useLocation } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { clearCart } from '../store/slices/cartSlice';
import { orderAPI } from '../api';

export const Success = () => {
  const location = useLocation();
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const orderId = params.get('orderId');
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const pollRef = useRef(null);
  const dispatch = useDispatch();
  const clearedRef = useRef(false);

  const fetchOrder = async () => {
    if (!orderId) return;
    try {
      const { order } = await orderAPI.getById(orderId);
      setOrder(order);
      if (order && order.paymentStatus === 'paid' && !clearedRef.current) {
        dispatch(clearCart());
        clearedRef.current = true;
      }
      return order;
    } catch (e) {
      setError(e.message || 'Failed to load order');
      return null;
    }
  };

  useEffect(() => {
    const init = async () => {
      if (!orderId) {
        setLoading(false);
        return;
      }
      await fetchOrder();
      setLoading(false);
      // Start polling until terminal state
      pollRef.current = setInterval(async () => {
        const o = await fetchOrder();
        const terminal = o && (o.paymentStatus === 'paid' || o.paymentStatus === 'failed' || o.status === 'cancelled');
        if (terminal && pollRef.current) {
          clearInterval(pollRef.current);
          pollRef.current = null;
        }
      }, 4000);
    };
    init();
    return () => {
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
    };
  }, [orderId]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchOrder();
    setRefreshing(false);
  };

  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24 flex items-center justify-center">
      <div className="w-full max-w-3xl px-6">
        <h1 className="text-white text-4xl italic font-semibold font-nunito mb-2">Payment Successful</h1>
        <p className="text-neutral-400 mb-6">Thank you. Your payment was processed successfully.</p>

        {loading && (
          <div className="text-neutral-400">Loading order...</div>
        )}

        {!loading && error && (
          <div className="text-red-400 mb-6">{error}</div>
        )}

        {!loading && order && (
          <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-6 mb-6">
            <div className="text-white font-semibold mb-2">Order #{order._id}</div>
            <div className="text-neutral-300 mb-4">Status: {order.status} • Payment: {order.paymentStatus}</div>
            <div className="text-white font-semibold mb-2">Items</div>
            <div className="space-y-2 mb-4">
              {order.products?.map((p) => (
                <div key={p._id || p.productId} className="flex justify-between text-neutral-300">
                  <span>{p.productId?.name || String(p.productId)}</span>
                  <span>x{p.quantity} • ${p.price}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-white text-lg font-bold">
              <span>Total</span>
              <span>${order.totalAmount?.toFixed ? order.totalAmount.toFixed(2) : order.totalAmount}</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-start gap-4">
          <button onClick={onRefresh} className="bg-[#1b2024] text-white px-4 py-2 rounded-lg border border-zinc-700 hover:bg-[#242a2f] transition-colors disabled:opacity-60" disabled={refreshing}>
            {refreshing ? 'Refreshing...' : 'Refresh Status'}
          </button>
          <Link to="/orders" className="bg-white text-[#0d0d12] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">View My Orders</Link>
          <Link to="/products" className="bg-[#1b2024] text-white px-6 py-3 rounded-lg border border-zinc-700 hover:bg-[#242a2f] transition-colors">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};

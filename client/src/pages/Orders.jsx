import { useEffect, useState } from 'react';
import { orderAPI } from '../api';
import { Link } from 'react-router-dom';

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const { orders } = await orderAPI.getMyOrders();
      setOrders(orders || []);
    } catch (e) {
      setError(e.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onCancel = async (id) => {
    if (!window.confirm('Cancel this order?')) return;
    try {
      setBusy(id);
      await orderAPI.cancel(id);
      await load();
    } catch (e) {
      alert(e.message || 'Failed to cancel');
    } finally {
      setBusy('');
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24">
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-white text-4xl italic font-semibold font-nunito mb-6">My Orders</h1>

        {loading && <div className="text-neutral-400">Loading...</div>}
        {!loading && error && <div className="text-red-400">{error}</div>}

        {!loading && !error && (
          <div className="space-y-4">
            {orders.length === 0 && (
              <div className="text-neutral-400">
                No orders yet. <Link className="text-white underline" to="/products">Shop now</Link>
              </div>
            )}
            {orders.map((o) => (
              <div key={o._id} className="bg-[#1b2024] border border-zinc-800 rounded-lg p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-white font-semibold">Order #{o._id}</div>
                    <div className="text-neutral-400 text-sm">{new Date(o.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="text-neutral-300">Status: <span className="text-white font-medium">{o.status}</span> • Payment: <span className="text-white font-medium">{o.paymentStatus}</span></div>
                </div>
                <div className="mt-4 space-y-1 text-neutral-300">
                  {o.products?.map((p, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{p.productId?.name || String(p.productId)}</span>
                      <span>x{p.quantity} • ${p.price}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-white font-bold">Total: ${o.totalAmount?.toFixed ? o.totalAmount.toFixed(2) : o.totalAmount}</div>
                  <div className="flex items-center gap-3">
                    {o.status === 'pending' && o.paymentStatus !== 'paid' && (
                      <button disabled={busy===o._id} onClick={() => onCancel(o._id)} className="bg-red-500/90 hover:bg-red-500 text-white px-4 py-2 rounded disabled:opacity-60">
                        {busy===o._id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                    <Link to={`/order/${o._id}`} className="bg-[#0d0d12] border border-zinc-700 hover:bg-[#242a2f] text-white px-4 py-2 rounded">Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

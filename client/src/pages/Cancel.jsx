import { Link } from 'react-router-dom';

export const Cancel = () => {
  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24 flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-white text-4xl italic font-semibold font-nunito mb-4">Payment Canceled</h1>
        <p className="text-neutral-400 mb-8">Your payment was canceled. You can try again anytime.</p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/cart" className="bg-white text-[#0d0d12] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Return to Cart</Link>
          <Link to="/products" className="bg-[#1b2024] text-white px-6 py-3 rounded-lg border border-zinc-700 hover:bg-[#242a2f] transition-colors">Browse Products</Link>
        </div>
      </div>
    </div>
  );
};

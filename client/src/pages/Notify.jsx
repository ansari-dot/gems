import { Link, useLocation } from 'react-router-dom';

export const Notify = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const status = params.get('pf_payment_id') ? 'Notification received' : 'Awaiting notification';

  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24 flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-white text-4xl italic font-semibold font-nunito mb-4">Payment Notify</h1>
        <p className="text-neutral-400 mb-6">{status}</p>
        <div className="text-left max-w-xl mx-auto bg-[#1b2024] border border-zinc-800 rounded-lg p-6 text-neutral-300 break-words">
          <div className="mb-2 font-semibold text-white">Query Params</div>
          <pre className="whitespace-pre-wrap text-sm">{location.search || 'None'}</pre>
        </div>
        <div className="flex items-center justify-center gap-4 mt-8">
          <Link to="/" className="bg-white text-[#0d0d12] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">Go Home</Link>
          <Link to="/cart" className="bg-[#1b2024] text-white px-6 py-3 rounded-lg border border-zinc-700 hover:bg-[#242a2f] transition-colors">View Cart</Link>
        </div>
      </div>
    </div>
  );
};

import { useState } from "react";
import { Sparkles } from "lucide-react";

export const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-purple-900 via-pink-900 to-blue-900 py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-8">
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
            Stay in Style
          </h2>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            Get exclusive access to new designs, special offers, and fashion tips delivered straight to your inbox
          </p>
        </div>

        {subscribed ? (
          <div className="bg-green-500/20 backdrop-blur-sm rounded-2xl p-6 border border-green-400/30">
            <div className="flex justify-center mb-2">
              <Sparkles className="w-12 h-12 text-green-400" />
            </div>
            <h3 className="text-white text-xl font-bold mb-2">Welcome to the Style Family!</h3>
            <p className="text-gray-200">Thanks for subscribing! Check your email for a special welcome gift.</p>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-6 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="bg-white text-purple-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105"
            >
              Subscribe
            </button>
          </form>
        )}

        {/* Social Proof */}
        <div className="flex items-center justify-center gap-8 mt-8 text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <div className="text-lg">📧</div>
            <span>Weekly Updates</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-lg">🎁</div>
            <span>Exclusive Offers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-lg">✨</div>
            <span>Early Access</span>
          </div>
        </div>
      </div>
    </section>
  );
};
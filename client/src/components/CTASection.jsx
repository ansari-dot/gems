export const CTASection = () => {
  return (
    <section className="relative bg-gradient-to-br from-black via-purple-950/50 to-pink-950/30 py-32">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-pink-500/20 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-blue-500/15 to-transparent rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Main CTA */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse" />
            <span className="text-purple-300 text-sm font-medium">Limited Time Offer</span>
          </div>
          
          <h2 className="text-white text-6xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-purple-200 via-pink-200 to-blue-200 bg-clip-text text-transparent">
            Join the Style Revolution
          </h2>
          
          <p className="text-gray-300 text-2xl md:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed">
            Be part of our exclusive community. Get 20% off your first order, 
            early access to new drops, and VIP treatment.
          </p>
          
          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mb-12">
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <div className="text-white text-3xl font-bold">12</div>
              <div className="text-gray-400 text-xs">HOURS</div>
            </div>
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <div className="text-white text-3xl font-bold">34</div>
              <div className="text-gray-400 text-xs">MINUTES</div>
            </div>
            <div className="bg-gradient-to-br from-gray-900/90 to-black/90 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
              <div className="text-white text-3xl font-bold">56</div>
              <div className="text-gray-400 text-xs">SECONDS</div>
            </div>
          </div>
          
          {/* Main CTA Button */}
          <button className="group relative bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white text-2xl font-bold px-16 py-6 rounded-3xl shadow-2xl transition-all duration-300 transform hover:scale-110 mb-8">
            <span className="relative z-10">Claim Your 20% Discount</span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />
          </button>
          
          <p className="text-gray-500 text-sm">No spam, unsubscribe anytime. 2,500+ happy customers already joined.</p>
        </div>

        {/* Secondary CTA Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Left Card */}
          <div className="group relative bg-gradient-to-br from-gray-900/90 to-black/90 rounded-3xl p-8 border border-white/10 hover:border-purple-500/30 transition-all duration-500 backdrop-blur-sm">
            <div className="text-center space-y-6">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🎨</div>
              <h3 className="text-white text-3xl font-bold">Custom Designs</h3>
              <p className="text-gray-400 leading-relaxed">
                Bring your vision to life. Work with our artists to create something truly unique.
              </p>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-8 py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Start Creating
              </button>
            </div>
          </div>
          
          {/* Right Card */}
          <div className="group relative bg-gradient-to-br from-gray-900/90 to-black/90 rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-500 backdrop-blur-sm">
            <div className="text-center space-y-6">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">👕</div>
              <h3 className="text-white text-3xl font-bold">Bulk Orders</h3>
              <p className="text-gray-400 leading-relaxed">
                Perfect for events, teams, or businesses. Get special pricing on large quantities.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold px-8 py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                Get Quote
              </button>
            </div>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="text-center group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🌱</div>
            <div className="text-white font-bold text-lg">Eco-Friendly</div>
            <div className="text-gray-400 text-sm">Sustainable Materials</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">⚡</div>
            <div className="text-white font-bold text-lg">Fast Shipping</div>
            <div className="text-gray-400 text-sm">2-3 Days Delivery</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">💎</div>
            <div className="text-white font-bold text-lg">Premium Quality</div>
            <div className="text-gray-400 text-sm">Built to Last</div>
          </div>
          <div className="text-center group">
            <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🎨</div>
            <div className="text-white font-bold text-lg">Unique Designs</div>
            <div className="text-gray-400 text-sm">Artist Created</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const GallerySection = () => {
  const featuredCollections = [
    {
      title: "Neon Dreams",
      description: "Electric colors and futuristic designs that glow",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=800&fit=crop&crop=center",
      count: "25+ Designs",
      price: "$29-39",
      trending: true
    },
    {
      title: "Botanical Bliss",
      description: "Nature-inspired prints with artistic flair",
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=800&fit=crop&crop=center",
      count: "18+ Designs",
      price: "$32-42",
      trending: false
    },
    {
      title: "Retro Wave",
      description: "80s synthwave aesthetics meet modern comfort",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop&crop=center",
      count: "22+ Designs",
      price: "$28-38",
      trending: true
    }
  ];

  const quickStats = [
    { number: "50K+", label: "Happy Customers", icon: "😊" },
    { number: "200+", label: "Unique Designs", icon: "🎨" },
    { number: "4.9★", label: "Average Rating", icon: "⭐" },
    { number: "24h", label: "Fast Shipping", icon: "🚀" }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-950 via-gray-900 to-black py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-white text-5xl italic font-semibold font-nunito mb-4">
            Our T-shirt Collection
          </h2>
          <p className="text-gray-400 text-lg font-medium max-w-3xl mx-auto">
            Discover the Art of Self-Expression: Explore Our Curated Selection of Premium T-shirt Designs
          </p>
        </div>

        {/* Main Collection Showcase - Horizontal Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {featuredCollections.map((collection, index) => (
            <div key={index} className="group relative">
              <div className="bg-gradient-to-br from-gray-900/90 to-black/90 rounded-3xl overflow-hidden border border-white/10 hover:border-pink-500/30 transition-all duration-500 transform hover:scale-105 backdrop-blur-sm">
                {/* Image Container */}
                <div className="relative h-96 overflow-hidden">
                  <img 
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Badges */}
                  {collection.trending && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      🔥 Trending
                    </div>
                  )}
                  
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-sm font-semibold">{collection.count}</span>
                      <span className="text-pink-400 font-bold">{collection.price}</span>
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-white text-2xl font-bold mb-2 group-hover:text-pink-300 transition-colors duration-300">
                      {collection.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {collection.description}
                    </p>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Explore Collection
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section - Different Layout */}
        <div className="bg-gradient-to-br from-gray-900/50 to-black/50 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {quickStats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-4xl mb-3 transform group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-1 group-hover:text-pink-400 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Shop All Collections
            </button>
            <button className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
              Create Custom Design
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

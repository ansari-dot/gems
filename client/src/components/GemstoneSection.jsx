import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, Heart } from 'lucide-react';

export const GemstoneSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const featuredProducts = [
    {
      title: "Cyberpunk Neon",
      description: "Futuristic glow-in-the-dark designs",
      price: "$45",
      originalPrice: "$60",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
      badge: "Limited Edition",
      colors: ["Neon Green", "Electric Blue", "Hot Pink"]
    },
    {
      title: "Minimalist Zen",
      description: "Clean designs for mindful living",
      price: "$35",
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=700&fit=crop&crop=center",
      badge: "Bestseller",
      colors: ["Pure White", "Charcoal", "Sage Green"]
    },
    {
      title: "Retro Arcade",
      description: "8-bit gaming nostalgia meets modern style",
      price: "$42",
      originalPrice: "$55",
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=700&fit=crop&crop=center",
      badge: "New Drop",
      colors: ["Pixel Purple", "Arcade Orange", "Game Boy Green"]
    }
  ];

  const nextProduct = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  const currentProduct = featuredProducts[currentIndex];

  return (
    <section className="relative py-20 bg-[#0b0d10]">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
            <span className="text-white text-sm font-medium">Featured Products</span>
          </div>
          
          <h2 className="text-white text-5xl md:text-6xl font-bold mb-6">
            Trending Now
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Discover our most popular designs that everyone's talking about. Limited quantities available.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Product Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
                  <span className="text-white text-sm font-bold">{currentProduct.badge}</span>
                </div>
                {currentProduct.originalPrice && (
                  <div className="bg-red-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-red-500/30">
                    <span className="text-red-400 text-sm font-bold">SALE</span>
                  </div>
                )}
              </div>
              
              <h3 className="text-white text-4xl md:text-5xl font-bold">
                {currentProduct.title}
              </h3>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                {currentProduct.description}
              </p>
              
              <div className="flex items-center gap-4">
                <span className="text-white text-3xl font-bold">{currentProduct.price}</span>
                {currentProduct.originalPrice && (
                  <span className="text-gray-500 line-through text-xl">{currentProduct.originalPrice}</span>
                )}
              </div>
              
              {/* Color Options */}
              <div className="space-y-2">
                <p className="text-gray-400 text-sm">Available Colors:</p>
                <div className="flex flex-wrap gap-2">
                  {currentProduct.colors.map((color, idx) => (
                    <div key={idx} className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/20">
                      <span className="text-white text-sm">{color}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="group relative bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="group relative border border-white/30 text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" />
                  Wishlist
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Product Slider */}
          <div className="relative">
            <div className="relative bg-[#0f1317]/60 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10">
              {/* Product Image */}
              <div className="relative h-[500px] overflow-hidden">
                <img 
                  src={currentProduct.image}
                  alt={currentProduct.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              
              {/* Navigation Buttons */}
              <button 
                onClick={prevProduct}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 hover:bg-black/70 transition-all duration-300"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                onClick={nextProduct}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-3 rounded-full border border-white/20 hover:bg-black/70 transition-all duration-300"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              
              {/* Slider Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {featuredProducts.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'bg-white w-8' : 'bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-8 mt-16">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="group relative bg-white text-black px-12 py-4 rounded-2xl font-bold text-xl hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
              <span className="relative z-10">Shop All Products</span>
            </button>
            
            <button className="group relative border-2 border-white/30 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
              <span className="relative z-10">Create Custom Design</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

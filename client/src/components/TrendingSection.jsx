import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, Star, ShoppingBag } from 'lucide-react';

export const TrendingSection = () => {
  const [currentProductIndex, setCurrentProductIndex] = useState(0);
  const [trendingProducts, setTrendingProducts] = useState([]);

  useEffect(() => {
    // Mock T-shirt and pen products
    const mockTrending = [
      {
        id: 1,
        name: "Premium Cotton Polo Shirt",
        price: "$49.99",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
        rating: 4.9,
        sales: 234,
        description: "Classic polo shirt crafted from 100% premium cotton. Features a comfortable fit with a timeless design that works for any occasion.",
        features: ["100% Cotton", "Classic Fit", "Machine Washable", "Available in 2 colors"],
        colors: ["black", "white"]
      },
      {
        id: 2,
        name: "Executive Ballpoint Pen",
        price: "$89.99",
        image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=700&fit=crop&crop=center",
        rating: 4.8,
        sales: 189,
        description: "Luxury ballpoint pen with precision engineering. Perfect for professionals who demand quality and style in their writing instruments.",
        features: ["Premium Metal Body", "Smooth Ink Flow", "Ergonomic Grip", "Gift Box Included"],
        colors: ["silver", "gold"]
      },
      {
        id: 3,
        name: "Performance Polo Shirt",
        price: "$59.99",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=700&fit=crop&crop=center",
        rating: 4.9,
        sales: 156,
        description: "High-performance polo shirt with moisture-wicking technology. Ideal for active lifestyles and sports enthusiasts.",
        features: ["Moisture Wicking", "Quick Dry", "UV Protection", "Anti-Odor"],
        colors: ["navy", "gray"]
      },
      {
        id: 4,
        name: "Designer Fountain Pen",
        price: "$129.99",
        image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=700&fit=crop&crop=center",
        rating: 4.7,
        sales: 142,
        description: "Elegant fountain pen combining traditional craftsmanship with modern design. A perfect writing instrument for discerning individuals.",
        features: ["Iridium Nib", "Ink Converter", "Luxury Case", "Lifetime Warranty"],
        colors: ["black", "rose gold"]
      }
    ];
    setTrendingProducts(mockTrending);
  }, []);

  const nextProduct = () => {
    setCurrentProductIndex((prev) => (prev + 1) % trendingProducts.length);
  };

  const prevProduct = () => {
    setCurrentProductIndex((prev) => (prev - 1 + trendingProducts.length) % trendingProducts.length);
  };

  const currentProduct = trendingProducts[currentProductIndex];

  if (!currentProduct) {
    return <div className="animate-pulse">Loading...</div>;
  }

  return (
    <div className="px-6 py-12">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <TrendingUp className="w-8 h-8 text-white" />
          <h2 className="text-4xl font-bold text-white">
            Trending Now
          </h2>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Discover our most sought-after products that are captivating customers worldwide
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Product Info Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="bg-white/10 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              Hot
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-white fill-current" />
              <span className="text-white text-sm">{currentProduct.rating}</span>
              <span className="text-gray-500 text-sm">({currentProduct.sales} sold)</span>
            </div>
          </div>

          <h3 className="text-3xl font-bold text-white mb-4">
            {currentProduct.name}
          </h3>
          
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            {currentProduct.description}
          </p>

          <div className="space-y-3 mb-6">
            <h4 className="text-white font-semibold mb-2">Key Features:</h4>
            {currentProduct.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                <span className="text-gray-300">{feature}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-white">{currentProduct.price}</span>
            <div className="flex gap-2">
              {currentProduct.colors.map((color, index) => (
                <div 
                  key={index}
                  className={`w-6 h-6 rounded-full border border-white/30 ${
                    color === 'white' ? 'bg-white' :
                    color === 'black' ? 'bg-black' :
                    color === 'gray' ? 'bg-gray-500' :
                    color === 'navy' ? 'bg-blue-900' :
                    color === 'silver' ? 'bg-gray-400' :
                    color === 'gold' ? 'bg-yellow-600' :
                    color === 'rose gold' ? 'bg-pink-300' :
                    'bg-gray-400'
                  }`}
                ></div>
              ))}
            </div>
          </div>

          <button className="bg-white text-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Add to Cart
          </button>
        </div>

        {/* Product Image Slider Column */}
        <div className="relative">
          <div className="aspect-square overflow-hidden bg-zinc-800/50 rounded-2xl border border-zinc-700/50">
            <img 
              src={currentProduct.image} 
              alt={currentProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Slider Controls */}
          <button 
            onClick={prevProduct}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition-all duration-300"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button 
            onClick={nextProduct}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/20 transition-all duration-300"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slider Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {trendingProducts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentProductIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentProductIndex 
                    ? 'bg-white w-8' 
                    : 'bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto hover:bg-white/20">
          View All Trending
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

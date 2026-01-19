import { useState } from 'react';
import { Palette, Gem, Crown, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';

export const CustomDesignSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('tshirts');
  const [selectedTshirt, setSelectedTshirt] = useState(0);

  const categories = [
    { id: 'tshirts', name: 'T-Shirts', icon: Crown },
    { id: 'polos', name: 'Polo Shirts', icon: Sparkles },
    { id: 'custom', name: 'Custom Design', icon: Palette }
  ];

  const tshirtOptions = [
    {
      id: 1,
      name: "Classic White Tee",
      price: "$29.99",
      color: "white",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
      description: "Premium cotton classic fit t-shirt",
      model3d: "https://sketchfab.com/3d-models/t-shirt-c1a3e5eb9b5445f4b7d4be82f1127eba/embed"
    },
    {
      id: 2,
      name: "Black Essential Tee",
      price: "$29.99",
      color: "black",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=700&fit=crop&crop=center",
      description: "Versatile black t-shirt for any occasion",
      model3d: "https://sketchfab.com/3d-models/oversized-t-shirt-3b6e78d6a1a74370a6e5af6f312d38f7/embed"
    },
    {
      id: 3,
      name: "Navy Performance Tee",
      price: "$34.99",
      color: "navy",
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=700&fit=crop&crop=center",
      description: "Athletic performance moisture-wicking tee",
      model3d: "https://sketchfab.com/3d-models/t-shirt-low-poly-3e4b13a502884acfbd79cee0f9cd8876/embed"
    },
    {
      id: 4,
      name: "Gray Casual Tee",
      price: "$27.99",
      color: "gray",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
      description: "Comfortable everyday casual t-shirt",
      model3d: "https://sketchfab.com/3d-models/t-shirt-c1a3e5eb9b5445f4b7d4be82f1127eba/embed"
    }
  ];

  const customSteps = [
    {
      step: 1,
      title: "Choose Your T-Shirt",
      description: "Select from our premium collection or design your own"
    },
    {
      step: 2,
      title: "Try It On",
      description: "See how it looks on our 3D model in real-time"
    },
    {
      step: 3,
      title: "Customize Details",
      description: "Add text, logos, or choose different colors"
    },
    {
      step: 4,
      title: "Order & Enjoy",
      description: "Get your custom t-shirt delivered to your doorstep"
    }
  ];

  const currentTshirt = tshirtOptions[selectedTshirt];

  return (
    <div className="px-6 py-12">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Palette className="w-8 h-8 text-white" />
          <h2 className="text-4xl font-bold text-white">
            3D T-Shirt Try-On Studio
          </h2>
        </div>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Try on different t-shirts virtually on our 3D model and see how they look before you buy
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
        {/* Left Column - T-Shirt Selection */}
        <div className="space-y-8">
          <div className="bg-zinc-900/50 rounded-2xl border border-zinc-700/30 p-8">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Crown className="w-6 h-6 text-white" />
              Choose Your Style
            </h3>
            
            <div className="grid grid-cols-1 gap-4 mb-8">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-white/10 border-white text-white'
                        : 'bg-zinc-800/50 border-zinc-700 text-gray-400 hover:border-white hover:text-white'
                    }`}
                  >
                    <Icon className="w-6 h-6 mb-2 mx-auto" />
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* T-Shirt Options */}
            {selectedCategory === 'tshirts' && (
              <div className="space-y-4">
                <h4 className="text-white font-semibold mb-4">Available T-Shirts:</h4>
                {tshirtOptions.map((tshirt, index) => (
                  <button
                    key={tshirt.id}
                    onClick={() => setSelectedTshirt(index)}
                    className={`w-full p-4 rounded-xl border transition-all duration-300 flex items-center justify-between ${
                      selectedTshirt === index
                        ? 'bg-white/10 border-white'
                        : 'bg-zinc-800/50 border-zinc-700 hover:border-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full border border-white/30 ${
                        tshirt.color === 'white' ? 'bg-white' :
                        tshirt.color === 'black' ? 'bg-black' :
                        tshirt.color === 'navy' ? 'bg-blue-900' :
                        tshirt.color === 'gray' ? 'bg-gray-500' :
                        'bg-gray-400'
                      }`}></div>
                      <div className="text-left">
                        <div className="text-white font-medium">{tshirt.name}</div>
                        <div className="text-gray-400 text-sm">{tshirt.price}</div>
                      </div>
                    </div>
                    <div className="text-gray-400 text-sm">Try On →</div>
                  </button>
                ))}
              </div>
            )}

            <button className="w-full bg-white text-black px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Buy Current T-Shirt
            </button>
          </div>
        </div>

        {/* Right Column - 3D Model */}
        <div className="relative">
          <div className="bg-zinc-900/50 border border-zinc-700/30 rounded-2xl p-8">
            <h4 className="text-xl font-bold text-white mb-6">3D Virtual Try-On</h4>
            
            {/* 3D Model Container */}
            <div className="relative aspect-square bg-zinc-800/50 rounded-xl overflow-hidden mb-6">
              {/* Body Model (Background) */}
              <div className="absolute inset-0 sketchfab-embed-wrapper">
                <iframe 
                  title="Men Body" 
                  frameBorder="0" 
                  allowFullScreen 
                  mozallowfullscreen="true" 
                  webkitallowfullscreen="true" 
                  allow="autoplay; fullscreen; xr-spatial-tracking" 
                  xr-spatial-tracking 
                  execution-while-out-of-viewport 
                  execution-while-not-rendered 
                  web-share 
                  src="https://sketchfab.com/models/8908b48bb3a441c8bf455a7d23e23ef9/embed"
                  className="w-full h-full rounded-xl opacity-30"
                >
                </iframe>
              </div>
              
              {/* T-Shirt Model (Overlay) */}
              <div className="absolute inset-0 sketchfab-embed-wrapper">
                <iframe 
                  title={`${currentTshirt.name} 3D Model`}
                  frameBorder="0" 
                  allowFullScreen 
                  mozallowfullscreen="true" 
                  webkitallowfullscreen="true" 
                  allow="autoplay; fullscreen; xr-spatial-tracking" 
                  xr-spatial-tracking 
                  execution-while-out-of-viewport 
                  execution-while-not-rendered 
                  web-share 
                  src={currentTshirt.model3d}
                  className="w-full h-full rounded-xl"
                >
                </iframe>
              </div>
              
              {/* Current T-Shirt Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-semibold">{currentTshirt.name}</div>
                    <div className="text-gray-300 text-sm">{currentTshirt.description}</div>
                    <div className="text-white font-bold mt-1">{currentTshirt.price}</div>
                  </div>
                  <button className="bg-white text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                    Buy Now
                  </button>
                </div>
              </div>
            </div>

            {/* Model Controls */}
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-4">
                Use mouse to rotate • Scroll to zoom • Click and drag to pan
              </p>
              <div className="flex gap-2 justify-center">
                <button className="bg-white/10 text-white px-4 py-2 rounded-lg hover:bg-white/20 transition-colors text-sm">
                  Reset View
                </button>
                <button className="bg-white/10 text-white px-4 py-2 rounded-lg hover:bg-white/20 transition-colors text-sm">
                  Fullscreen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-zinc-900/50 rounded-2xl border border-zinc-700/30 p-8">
        <h4 className="text-xl font-bold text-white mb-6 text-center">How It Works</h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {customSteps.map((step) => (
            <div key={step.step} className="text-center">
              <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center text-black font-bold mx-auto mb-4">
                {step.step}
              </div>
              <h5 className="text-white font-semibold mb-2">{step.title}</h5>
              <p className="text-gray-400 text-sm">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mt-12">
        <div className="inline-flex items-center gap-2 text-white mb-4">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-medium">Premium Quality & Perfect Fit Guaranteed</span>
          <Sparkles className="w-5 h-5" />
        </div>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Experience the future of online shopping with our 3D virtual try-on technology. 
          See exactly how your t-shirt will look before you buy, ensuring the perfect fit every time.
        </p>
      </div>
    </div>
  );
};

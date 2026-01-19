import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import { ShoppingBag, Heart } from "lucide-react";

export const ProductShowcase = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  // Mock T-shirt products for showcase
  const mockTshirts = [
    {
      id: 1,
      name: "Urban Street Art",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
      category: "Streetwear",
      description: "Bold graffiti-inspired design for the urban warrior",
      colors: ["black", "white", "gray"]
    },
    {
      id: 2,
      name: "Minimalist Logo",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=700&fit=crop&crop=center",
      category: "Minimal",
      description: "Clean, simple design that speaks volumes",
      colors: ["white", "navy", "black"]
    },
    {
      id: 3,
      name: "Nature Vibes",
      price: 32.99,
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=700&fit=crop&crop=center",
      category: "Nature",
      description: "Connect with nature through organic designs",
      colors: ["green", "brown", "cream"]
    },
    {
      id: 4,
      name: "Retro Wave",
      price: 27.99,
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=600&h=700&fit=crop&crop=center",
      category: "Retro",
      description: "80s synthwave aesthetics meet modern comfort",
      colors: ["purple", "pink", "black"]
    },
    {
      id: 5,
      name: "Abstract Geometry",
      price: 31.99,
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
      category: "Abstract",
      description: "Geometric patterns that challenge perception",
      colors: ["white", "gray", "blue"]
    },
    {
      id: 6,
      name: "Vintage Band",
      price: 34.99,
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=700&fit=crop&crop=center",
      category: "Vintage",
      description: "Classic rock-inspired vintage aesthetics",
      colors: ["black", "charcoal", "white"]
    }
  ];

  useEffect(() => {
    setTimeout(() => {
      setFeaturedProducts(mockTshirts);
      setLoading(false);
    }, 1000);
  }, []);

  const handleAddToCart = (product) => {
    const productWithImage = {
      ...product,
      image: product.image
    };
    
    dispatch(addToCart(productWithImage));
  };

  const handleShopNow = () => {
    navigate("/products");
  };

  if (loading) {
    return (
      <section className="py-20 bg-[#0b0d10]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Featured Collection
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Discover our most popular T-shirt designs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#0f1317]/60 backdrop-blur-md rounded-3xl p-6 animate-pulse border border-white/10">
                <div className="w-full h-64 bg-white/5 rounded-xl mb-4"></div>
                <div className="h-6 bg-white/10 rounded mb-2"></div>
                <div className="h-4 bg-white/10 rounded mb-4"></div>
                <div className="h-8 bg-white/10 rounded w-24"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-[#0b0d10]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
            <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse" />
            <span className="text-white text-sm font-medium">Popular Products</span>
          </div>
          
          <h2 className="text-white text-5xl md:text-6xl font-bold mb-6">
            Featured Collection
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed mb-8">
            Discover our most popular T-shirt designs, crafted with premium materials and unique artistic vision
          </p>
          
          <button 
            onClick={handleShopNow}
            className="bg-white text-black px-12 py-4 rounded-2xl font-bold text-xl hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
          >
            View All Products
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProducts.map((product) => (
            <div 
              key={product.id} 
              className="group bg-[#0f1317]/60 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden h-80">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-white/10 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold border border-white/20">
                    {product.category}
                  </span>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 space-y-4">
                <h3 className="text-white text-xl font-bold group-hover:text-gray-300 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {product.description}
                </p>

                {/* Color Options */}
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-xs">Colors:</span>
                  {product.colors.map((color, index) => (
                    <div 
                      key={index}
                      className={`w-4 h-4 rounded-full border border-white/30 ${
                        color === 'white' ? 'bg-white' :
                        color === 'black' ? 'bg-black' :
                        color === 'gray' ? 'bg-gray-500' :
                        color === 'navy' ? 'bg-blue-900' :
                        color === 'cream' ? 'bg-yellow-100' :
                        color === 'green' ? 'bg-green-600' :
                        color === 'brown' ? 'bg-amber-800' :
                        color === 'purple' ? 'bg-purple-600' :
                        color === 'pink' ? 'bg-pink-500' :
                        color === 'blue' ? 'bg-blue-600' :
                        color === 'charcoal' ? 'bg-gray-800' :
                        'bg-gray-400'
                      }`}
                    ></div>
                  ))}
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between pt-4">
                  <span className="text-white text-2xl font-bold">
                    ${product.price}
                  </span>
                  
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleAddToCart(product)}
                      className="bg-white text-black p-3 rounded-xl hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
                    >
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                    <button className="border border-white/30 text-white p-3 rounded-xl hover:bg-white hover:text-black transition-all duration-300">
                      <Heart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-[#0f1317]/60 backdrop-blur-md rounded-3xl p-8 border border-white/10">
          <h3 className="text-white text-2xl font-bold mb-4">
            Want to See More?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Explore our complete collection of unique T-shirt designs. From minimalist to bold, 
            from casual to statement pieces - find the perfect tee that matches your style.
          </p>
          <button 
            onClick={handleShopNow}
            className="bg-white text-black px-12 py-4 rounded-2xl font-bold text-xl hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
          >
            Explore Full Collection
          </button>
        </div>
      </div>
    </section>
  );
};

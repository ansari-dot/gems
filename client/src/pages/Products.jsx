import { useState, useMemo, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setCategory,
  fetchProducts,
  fetchProductsByCategory,
  setSearchTerm,
  setSortBy,
  setSortOrder,
  setPriceRange,
} from "../store/slices/productSlice";
import { addToCart, setLoading, setError, clearCart } from "../store/slices/cartSlice";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { productAPI, cartAPI } from "../api";

export const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    items,
    selectedCategory,
    priceRange,
    sortBy,
    sortOrder,
    searchTerm,
    categories,
    loading,
    error,
  } = useSelector((state) => state.products);

  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const cartItems = useSelector((state) => state.cart.items);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch products on component mount
  useEffect(() => {
    console.log("Component mounted, fetching all products...");
    dispatch(fetchProducts());
  }, [dispatch]);

  // Debug logging
  useEffect(() => {
    console.log("Products state:", {
      items,
      categories,
      selectedCategory,
      loading,
      error,
    });
    console.log("Current cart items:", cartItems);
    if (items.length > 0) {
      console.log("First product structure:", items[0]);
      console.log(
        "All product categories:",
        items.map((p) => ({
          name: p.name,
          category: p.category,
          id: p._id || p.id,
        }))
      );
    }
  }, [items, categories, selectedCategory, loading, error, cartItems]);

  // Handle category change and fetch products by category
  const handleCategoryChange = (category) => {
    console.log("handleCategoryChange called with:", category);
    dispatch(setCategory(category));

    if (category === "all") {
      dispatch(fetchProducts());
    } else {
      const hasProductsForCategory = items.some(
        (item) => item.category === category
      );
      console.log(`Has products for category ${category}:`, hasProductsForCategory);
      if (!hasProductsForCategory) {
        dispatch(fetchProductsByCategory(category));
      }
    }
  };

  // Filtering logic
  const filteredProducts = useMemo(() => {
    let filtered = items;

    if (selectedCategory !== "all") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    filtered = filtered.filter(
      (item) => item.price >= priceRange[0] && item.price <= priceRange[1]
    );

    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered = [...filtered].sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (typeof aValue === "string") {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (sortOrder === "asc") {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [items, selectedCategory, priceRange, sortBy, sortOrder, searchTerm]);

  const handleAddToCart = async (product) => {
    // Construct full image URL
    const imageUrl = `http://localhost:5000/uploads/products/${product.image}`;
    
    if (!isLoggedIn) {
      // Allow adding to cart when not logged in - store locally
      dispatch(
        addToCart({
          id: product._id || product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: imageUrl,
        })
      );
      alert(`${product.name} added to cart! Please login to save your cart.`);
      return;
    }

    try {
      // Show loading state
      dispatch(setLoading(true));
      dispatch(setError(null));

      // Add to backend first
      const response = await cartAPI.addToCart(product._id || product.id, 1);
      console.log('Cart API response:', response);

      // Then add to local Redux store
      dispatch(
        addToCart({
          id: product._id || product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: imageUrl,
        })
      );

      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Failed to add to cart:', error);
      dispatch(setError(error.message));
      
      // still add to local store as fallback
      dispatch(
        addToCart({
          id: product._id || product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: imageUrl,
        })
      );
      
      alert(`${product.name} added to cart locally (sync failed)`);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleDebugCart = () => {
    console.log('Current cart state:', cartItems);
    console.log('Is logged in:', isLoggedIn);
    alert(`Current cart has ${cartItems.length} items. Check console for details.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black pt-24">
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: linear-gradient(45deg, #3b82f6, #8b5cf6);
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Premium Gemstone Collection
          </h1>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed">
            Discover our exquisite collection of rare and precious gemstones.
          </p>
        </div>

        {/* Results Count */}
        <div className="flex justify-center mb-8">
          <div className="text-neutral-400">
            Showing {filteredProducts.length} of {items.length} gemstones
          </div>
        </div>

        {/* Debug Cart Button */}
        <div className="flex justify-center mb-4">
          <button
            onClick={handleDebugCart}
            className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg"
          >
            Debug Cart ({cartItems.length} items)
          </button>
        </div>

        {/* Filter Section */}
        <div className="mb-8">
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg transition-all flex items-center gap-3"
            >
              {showFilters ? "Hide Filters" : "Apply Filters"}
            </button>
          </div>

          {showFilters && (
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Search */}
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-3">
                    Search Products
                  </label>
                  <input
                    type="text"
                    placeholder="Search gemstones..."
                    value={searchTerm}
                    onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400"
                  />
                </div>

                {/* Sort */}
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-3">
                    Sort By
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={sortBy}
                      onChange={(e) => dispatch(setSortBy(e.target.value))}
                      className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
                    >
                      <option value="name">Name</option>
                      <option value="price">Price</option>
                      <option value="category">Category</option>
                    </select>
                    <button
                      onClick={() =>
                        dispatch(
                          setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                        )
                      }
                      className="px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white hover:bg-gray-700"
                    >
                      {sortOrder === "asc" ? "↑" : "↓"}
                    </button>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-3">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white"
                  >
                    <option value="all">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-gray-300 text-sm font-semibold mb-3">
                    Price Range
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={priceRange[0]}
                        onChange={(e) =>
                          dispatch(
                            setPriceRange([
                              parseInt(e.target.value),
                              priceRange[1],
                            ])
                          )
                        }
                        className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                      />
                      <input
                        type="range"
                        min="0"
                        max="10000"
                        value={priceRange[1]}
                        onChange={(e) =>
                          dispatch(
                            setPriceRange([
                              priceRange[0],
                              parseInt(e.target.value),
                            ])
                          )
                        }
                        className="flex-1 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                      />
                    </div>
                    <div className="text-center text-white font-semibold">
                      ${priceRange[0]} - ${priceRange[1]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center text-gray-300 py-20">Loading...</div>
        ) : error ? (
          <div className="text-red-400 text-center py-20">Error: {error}</div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const imageUrl = `http://localhost:5000/uploads/products/${product.image}`;
              return (
                <div
                  key={product._id || product.id}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden group transition-transform transform hover:-translate-y-2"
                >
                  <img
                    src={imageUrl}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="p-6">
                    <h3 className="text-white text-xl font-bold mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-300 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-white text-2xl font-bold">
                        ${product.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold text-sm shadow-lg flex items-center gap-2"
                      >
                        <ShoppingCart size={16} />
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-32 text-gray-400">
            No gemstones found.
          </div>
        )}
      </div>
    </div>
  );
};

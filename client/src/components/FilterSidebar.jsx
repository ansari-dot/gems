import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  setCategory, 
  setPriceRange, 
  setSortBy, 
  setSortOrder, 
  setSearchTerm, 
  clearFilters 
} from '../store/slices/productSlice';
import { Filter, X, Search } from 'lucide-react';

export const FilterSidebar = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const { selectedCategory, priceRange, sortBy, sortOrder, searchTerm, categories } = useSelector((state) => state.products);
  
  const [localPriceRange, setLocalPriceRange] = useState(priceRange);
  const [localSearchTerm, setLocalSearchTerm] = useState(searchTerm);
  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' },
    { value: 'category', label: 'Category' }
  ];

  const handlePriceRangeChange = (index, value) => {
    const newRange = [...localPriceRange];
    newRange[index] = parseInt(value);
    setLocalPriceRange(newRange);
  };

  const applyPriceFilter = () => {
    dispatch(setPriceRange(localPriceRange));
  };

  const handleSearchChange = (value) => {
    setLocalSearchTerm(value);
    dispatch(setSearchTerm(value));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setLocalPriceRange([0, 10000]);
    setLocalSearchTerm('');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-50
        w-80 bg-[#1b2024] border-r border-zinc-800
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 h-full overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white text-xl font-semibold flex items-center gap-2">
              <Filter size={20} />
              Filters
            </h2>
            <button
              onClick={onClose}
              className="lg:hidden text-neutral-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          {/* Search */}
          <div className="mb-6">
            <label className="block text-white text-sm font-medium mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" size={16} />
              <input
                type="text"
                value={localSearchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-[#0d0d12] border border-zinc-600 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:border-white"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <h3 className="text-white text-sm font-medium mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => dispatch(setCategory(category))}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-white text-[#0d0d12] font-medium'
                      : 'text-neutral-400 hover:text-white hover:bg-[#252a2e]'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-white text-sm font-medium mb-3">Price Range</h3>
            <div className="space-y-3">
              <div>
                <label className="text-neutral-400 text-xs">Min Price: ${localPriceRange[0]}</label>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  value={localPriceRange[0]}
                  onChange={(e) => handlePriceRangeChange(0, e.target.value)}
                  className="w-full accent-white"
                />
              </div>
              <div>
                <label className="text-neutral-400 text-xs">Max Price: ${localPriceRange[1]}</label>
                <input
                  type="range"
                  min="0"
                  max="10000"
                  value={localPriceRange[1]}
                  onChange={(e) => handlePriceRangeChange(1, e.target.value)}
                  className="w-full accent-white"
                />
              </div>
              <button
                onClick={applyPriceFilter}
                className="w-full bg-white text-[#0d0d12] py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Apply Price Filter
              </button>
            </div>
          </div>

          {/* Sort By */}
          <div className="mb-6">
            <h3 className="text-white text-sm font-medium mb-3">Sort By</h3>
            <div className="space-y-3">
              <select
                value={sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value))}
                className="w-full px-3 py-2 bg-[#0d0d12] border border-zinc-600 rounded-lg text-white focus:outline-none focus:border-white"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <div className="flex gap-2">
                <button
                  onClick={() => dispatch(setSortOrder('asc'))}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                    sortOrder === 'asc'
                      ? 'bg-white text-[#0d0d12]'
                      : 'bg-[#0d0d12] text-neutral-400 border border-zinc-600 hover:text-white'
                  }`}
                >
                  Ascending
                </button>
                <button
                  onClick={() => dispatch(setSortOrder('desc'))}
                  className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                    sortOrder === 'desc'
                      ? 'bg-white text-[#0d0d12]'
                      : 'bg-[#0d0d12] text-neutral-400 border border-zinc-600 hover:text-white'
                  }`}
                >
                  Descending
                </button>
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={handleClearFilters}
            className="w-full bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </>
  );
};
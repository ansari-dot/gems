export const DiamondSection = () => {
  const tshirtStyles = [
    {
      title: "Urban Streetwear",
      description: "Bold graphics and oversized fits for the modern urbanite.",
      features: ["Oversized Fit", "Bold Graphics", "Street Art Inspired"],
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=600&fit=crop&crop=center",
      color: "from-purple-600 to-pink-600"
    },
    {
      title: "Minimalist Chic",
      description: "Clean lines and subtle elegance for the refined taste.",
      features: ["Slim Fit", "Subtle Details", "Premium Fabric"],
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=600&fit=crop&crop=center",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Vintage Revival",
      description: "Nostalgic designs with a modern twist.",
      features: ["Retro Prints", "Washed Effect", "Classic Cuts"],
      image: "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500&h=600&fit=crop&crop=center",
      color: "from-orange-600 to-red-600"
    },
    {
      title: "Eco-Conscious",
      description: "Sustainable fashion that doesn't compromise on style.",
      features: ["Organic Cotton", "Eco-Friendly Dyes", "Sustainable"],
      image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&h=600&fit=crop&crop=center",
      color: "from-green-600 to-emerald-600"
    }
  ];

  return (
    <section className="relative py-32 bg-gradient-to-br from-black via-gray-950 to-purple-950/20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse" />
            <span className="text-purple-300 text-sm font-medium">Our Signature Collections</span>
          </div>
          
          <h2 className="text-white text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Style Categories
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            From street art to minimalist chic, discover the perfect style that matches your personality. 
            Each collection tells a unique story.
          </p>
        </div>

        {/* Grid Layout - 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tshirtStyles.map((style, index) => (
            <div key={index} className="group relative">
              <div className="relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 transform hover:scale-105">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${style.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                
                {/* Content Grid */}
                <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                  {/* Image Side */}
                  <div className="relative">
                    <div className="relative transform group-hover:scale-110 transition-transform duration-500">
                      <img 
                        src={style.image}
                        alt={style.title}
                        className="w-full h-64 object-cover rounded-2xl shadow-2xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
                    </div>
                    
                    {/* Floating Badge */}
                    <div className="absolute -top-2 -right-2 bg-white text-black px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      NEW
                    </div>
                  </div>
                  
                  {/* Content Side */}
                  <div className="flex flex-col justify-center space-y-4">
                    <div>
                      <h3 className="text-white text-2xl font-bold mb-3 group-hover:text-purple-300 transition-colors duration-300">
                        {style.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">
                        {style.description}
                      </p>
                    </div>
                    
                    {/* Features */}
                    <div className="space-y-2">
                      {style.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-gray-300 text-sm">
                          <div className={`w-2 h-2 bg-gradient-to-r ${style.color} rounded-full mr-3`} />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    {/* CTA Button */}
                    <button className={`w-full bg-gradient-to-r ${style.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 mt-4`}>
                      Shop {style.title}
                    </button>
                  </div>
                </div>
                
                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="group relative bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
            <span className="relative z-10">View All Collections</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
          </button>
        </div>
      </div>
    </section>
  );
};

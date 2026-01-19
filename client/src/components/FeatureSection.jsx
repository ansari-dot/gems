import { Palette, Leaf, Printer, CheckCircle } from 'lucide-react';

export const FeatureSection = () => {
  const processSteps = [
    {
      step: "01",
      title: "Design Creation",
      description: "Our artists create unique, trend-setting designs inspired by street culture, art, and current fashion movements.",
      icon: <Palette className="w-6 h-6" />,
      color: "from-purple-600 to-pink-600"
    },
    {
      step: "02",
      title: "Material Selection",
      description: "We source premium organic cotton and eco-friendly materials that are soft, durable, and sustainable.",
      icon: <Leaf className="w-6 h-6" />,
      color: "from-green-600 to-emerald-600"
    },
    {
      step: "03",
      title: "Precision Printing",
      description: "Advanced printing technology ensures vibrant colors and sharp details that won't fade or crack.",
      icon: <Printer className="w-6 h-6" />,
      color: "from-blue-600 to-cyan-600"
    },
    {
      step: "04",
      title: "Quality Control",
      description: "Every T-shirt undergoes rigorous quality checks to ensure perfect fit, finish, and durability.",
      icon: <CheckCircle className="w-6 h-6" />,
      color: "from-orange-600 to-red-600"
    }
  ];

  return (
    <section className="relative py-32 bg-gradient-to-br from-gray-950 via-black to-purple-950/30">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-br from-purple-500/15 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-tl from-pink-500/15 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl animate-pulse delay-500" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-6 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse" />
            <span className="text-blue-300 text-sm font-medium">Our Process</span>
          </div>
          
          <h2 className="text-white text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-200 via-blue-200 to-pink-200 bg-clip-text text-transparent">
            From Concept to Creation
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed">
            Every T-shirt goes through a meticulous process that combines artistry, technology, and sustainability 
            to deliver premium quality that exceeds expectations.
          </p>
        </div>

        {/* Process Steps - Vertical Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-500/30 via-pink-500/30 to-transparent" />
          
          <div className="space-y-16">
            {processSteps.map((step, index) => (
              <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                {/* Content Side */}
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'}`}>
                  <div className="group relative">
                    <div className="bg-gradient-to-br from-gray-900/90 to-black/90 rounded-3xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-500 transform hover:scale-105 backdrop-blur-sm">
                      {/* Step Number */}
                      <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${step.color} rounded-2xl mb-6 ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'}`}>
                        <span className="text-white font-bold text-lg">{step.step}</span>
                      </div>
                      
                      {/* Icon */}
                      <div className={`flex items-center justify-center w-16 h-16 bg-gradient-to-r ${step.color} rounded-2xl mb-6 ${index % 2 === 0 ? 'ml-auto' : 'mr-auto'} shadow-lg`}>
                        <div className="text-white">
                          {step.icon}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="space-y-4">
                        <h3 className="text-white text-2xl font-bold group-hover:text-blue-300 transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      
                      {/* Hover Effect Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
                    </div>
                  </div>
                </div>
                
                {/* Center Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className={`w-6 h-6 bg-gradient-to-r ${step.color} rounded-full border-4 border-black shadow-lg`} />
                </div>
                
                {/* Empty Side */}
                <div className="w-1/2" />
              </div>
            ))}
          </div>
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
              <span className="relative z-10">Shop Our Collection</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
            </button>
            
            <button className="group relative border-2 border-white/30 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm">
              <span className="relative z-10">Learn More About Us</span>
            </button>
          </div>
          
          {/* Quality Promise */}
          <div className="mt-12 max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-gray-900/50 to-black/50 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <div className="text-center">
                <div className="text-4xl mb-4">🌟</div>
                <h4 className="text-white text-xl font-bold mb-3">Our Quality Promise</h4>
                <p className="text-gray-400 leading-relaxed">
                  We're so confident in our quality that we offer a 30-day money-back guarantee. 
                  If you're not completely satisfied, we'll make it right.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

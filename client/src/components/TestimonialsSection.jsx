import { Star, User } from 'lucide-react';

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fashion Blogger",
      content: "These T-shirts are absolutely amazing! The quality is outstanding and the designs are so unique. I've received so many compliments wearing them!",
      rating: 5,
      avatar: <User className="w-8 h-8 text-white" />
    },
    {
      name: "Mike Chen",
      role: "Graphic Designer",
      content: "As a designer, I appreciate the artistic quality of these shirts. The prints are vibrant and the fabric is incredibly comfortable.",
      rating: 5,
      avatar: <User className="w-8 h-8 text-white" />
    },
    {
      name: "Emma Rodriguez",
      role: "College Student",
      content: "Perfect for everyday wear! They're soft, durable, and the designs don't fade after washing. Definitely my go-to brand now.",
      rating: 5,
      avatar: <User className="w-8 h-8 text-white" />
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star 
        key={index} 
        className={`w-5 h-5 ${index < rating ? 'text-white fill-white' : 'text-gray-600'}`} 
      />
    ));
  };

  return (
    <section className="bg-[#0b0d10] py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">
            Join the Style Revolution
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Join thousands of satisfied customers who love our premium T-shirts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-[#0f1317]/60 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-zinc-800/40 hover:border-white/20 transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="mr-4">{testimonial.avatar}</div>
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              <p className="text-gray-300 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">10K+</div>
            <div className="text-gray-400 text-sm">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">50+</div>
            <div className="text-gray-400 text-sm">Unique Designs</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-gray-400 text-sm">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-white mb-2">Worldwide</div>
            <div className="text-gray-400 text-sm">Shipping</div>
          </div>
        </div>
      </div>
    </section>
  );
};
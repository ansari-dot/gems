import { Mail, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-[#0d0d12] pt-24">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-white text-5xl md:text-6xl italic font-semibold font-nunito mb-6">
            Contact Us
          </h1>
          <p className="text-stone-300 text-xl font-medium max-w-3xl mx-auto">
            Get in touch with us for inquiries about our gemstones
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-8 mb-8">
              <h2 className="text-white text-3xl italic font-semibold font-nunito mb-6">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-neutral-300 block mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0d0d12] border border-zinc-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="text-neutral-300 block mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0d0d12] border border-zinc-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="text-neutral-300 block mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#0d0d12] border border-zinc-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="text-neutral-300 block mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-[#0d0d12] border border-zinc-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-white text-[#0d0d12] py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div>
            <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-8 mb-8">
              <h2 className="text-white text-3xl italic font-semibold font-nunito mb-6">
                Contact Information
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[#0d0d12] p-3 rounded-lg">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Email</h3>
                    <p className="text-neutral-400">info@karakoramgems.com</p>
                    <p className="text-neutral-400">support@karakoramgems.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#0d0d12] p-3 rounded-lg">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Phone</h3>
                    <p className="text-neutral-400">+92 300 1234567</p>
                    <p className="text-neutral-400">+92 321 7654321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[#0d0d12] p-3 rounded-lg">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Address</h3>
                    <p className="text-neutral-400">Karakoram Highway</p>
                    <p className="text-neutral-400">Gilgit-Baltistan, Pakistan</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#1b2024] border border-zinc-800 rounded-lg p-8">
              <h2 className="text-white text-2xl font-semibold mb-4">Business Hours</h2>
              <div className="space-y-2 text-neutral-300">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

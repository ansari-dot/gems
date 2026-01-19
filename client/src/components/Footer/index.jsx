import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#27292b] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img
                src="https://c.animaapp.com/mgxlktfvbyn9qm/assets/FdKdCvkjSo8NmxqjJH7eYE.png"
                alt="Logo"
                className="h-16 w-16 object-cover"
              />
              <span className="text-white text-xl font-dm_serif_display">
                Karakoram Gems
              </span>
            </div>
            <p className="text-zinc-400 mb-6">
              Authentic gemstones from the heart of the Karakoram Mountains
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-[#1b2024] p-2 rounded-lg hover:bg-[#252a2e] transition-colors">
                <Facebook className="text-zinc-400" size={20} />
              </a>
              <a href="#" className="bg-[#1b2024] p-2 rounded-lg hover:bg-[#252a2e] transition-colors">
                <Instagram className="text-zinc-400" size={20} />
              </a>
              <a href="#" className="bg-[#1b2024] p-2 rounded-lg hover:bg-[#252a2e] transition-colors">
                <Twitter className="text-zinc-400" size={20} />
              </a>
              <a href="#" className="bg-[#1b2024] p-2 rounded-lg hover:bg-[#252a2e] transition-colors">
                <Youtube className="text-zinc-400" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-zinc-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-zinc-400 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-zinc-400 hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                  Ruby
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                  Emerald
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                  Aquamarine
                </a>
              </li>
              <li>
                <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                  Diamond
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-zinc-400">
                <Mail size={20} className="mt-1 flex-shrink-0" />
                <span>info@karakoramgems.com</span>
              </li>
              <li className="flex items-start gap-2 text-zinc-400">
                <Phone size={20} className="mt-1 flex-shrink-0" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-start gap-2 text-zinc-400">
                <MapPin size={20} className="mt-1 flex-shrink-0" />
                <span>Gilgit-Baltistan, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-zinc-400 text-center">
              © 2025 Karakoram Gems, Inc. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                Shipping Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

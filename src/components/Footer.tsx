import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-slate-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="text-3xl font-bold text-amber-400 mb-4">DispoDragons</div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transforming real estate contracts into revenue streams through expert coaching, 
              deal structuring, and exclusive buyer networks. Your success is our mission.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-amber-400" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-5 h-5 text-amber-400" />
                <span>hello@dispodragons.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span>123 Real Estate Blvd, Business City, BC 12345</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-gray-300 hover:text-amber-400 transition-colors">Services</a></li>
              <li><a href="#process" className="text-gray-300 hover:text-amber-400 transition-colors">How It Works</a></li>
              <li><a href="#resources" className="text-gray-300 hover:text-amber-400 transition-colors">Resources</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="/testimonials" className="text-gray-300 hover:text-amber-400 transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Connect With Us</h4>
            
            <div className="flex gap-4 mb-6">
              <a href="#" className="bg-slate-800 hover:bg-amber-400 p-3 rounded-lg transition-colors group">
                <Facebook className="w-5 h-5 text-gray-300 group-hover:text-slate-900" />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-amber-400 p-3 rounded-lg transition-colors group">
                <Twitter className="w-5 h-5 text-gray-300 group-hover:text-slate-900" />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-amber-400 p-3 rounded-lg transition-colors group">
                <Linkedin className="w-5 h-5 text-gray-300 group-hover:text-slate-900" />
              </a>
              <a href="#" className="bg-slate-800 hover:bg-amber-400 p-3 rounded-lg transition-colors group">
                <Instagram className="w-5 h-5 text-gray-300 group-hover:text-slate-900" />
              </a>
            </div>

            <ul className="space-y-3">
              <li><a href="/privacy" className="text-gray-300 hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-gray-300 hover:text-amber-400 transition-colors">Terms of Service</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-amber-400 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 DispoDragons. All rights reserved. Licensed Real Estate Services.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              Built for Real Estate Professionals • Powered by Experience
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative bg-slate-900 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Modern luxury real estate property"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-slate-900/80"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 lg:px-8">
        <div className="text-2xl font-bold text-amber-400">DispoDragons</div>
        <div className="hidden md:flex space-x-8">
          <a href="#services" className="hover:text-amber-400 transition-colors">Services</a>
          <a href="#process" className="hover:text-amber-400 transition-colors">Process</a>
          <a href="#resources" className="hover:text-amber-400 transition-colors">Resources</a>
          <a href="#contact" className="hover:text-amber-400 transition-colors">Contact</a>
        </div>
        <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-4 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2">
          <Phone size={16} />
          <span className="hidden sm:inline">Book Call</span>
        </button>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 px-6 py-16 lg:px-8 lg:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            Turn Real Estate Contracts into Revenue —{' '}
            <span className="text-amber-400">Faster, Smarter, Together</span>
          </h1>
          <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Structure deals. Plug into buyer networks. Get expert coaching.
            Transform your real estate contracts into consistent revenue streams with proven systems and personalized guidance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg">
              Submit a Deal
              <ArrowRight size={20} />
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-lg font-bold text-lg transition-all">
              View Coaching Plans
            </button>
          </div>
          
          <div className="mt-12 flex justify-center items-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span>Fast Deal Processing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span>Proven Track Record</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full"></div>
              <span>Expert Guidance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
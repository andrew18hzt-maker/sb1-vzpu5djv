import React from 'react';
import { ArrowRight, Calendar } from 'lucide-react';

const CTA = () => {
  return (
    <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to <span className="text-amber-400">Transform</span> Your Business?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Don't let another profitable deal slip away. Join hundreds of successful real estate 
          professionals who trust DispoDragons to accelerate their contract conversions.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-4 rounded-lg font-bold text-xl transition-all transform hover:scale-105 flex items-center gap-2 shadow-2xl">
            <ArrowRight size={24} />
            Submit Your Deal Now
          </button>
          
          <div className="text-gray-400">or</div>
          
          <button className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900 px-8 py-4 rounded-lg font-bold text-xl transition-all flex items-center gap-2">
            <Calendar size={24} />
            Book a Coaching Call
          </button>
        </div>

        <div className="mt-12 bg-slate-800 rounded-xl p-6 border border-gray-700 max-w-2xl mx-auto">
          <p className="text-gray-300 text-lg mb-4">
            <strong className="text-white">Limited Time:</strong> Get your first deal review absolutely free 
            when you submit within the next 48 hours.
          </p>
          <div className="flex items-center justify-center gap-2 text-amber-400 font-semibold">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
            <span>No risk, no obligation, just results</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
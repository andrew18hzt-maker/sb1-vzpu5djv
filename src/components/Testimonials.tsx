import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Real Estate Investor',
      image: 'https://images.pexels.com/photos/3762800/pexels-photo-3762800.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: 'DispoDragons helped me convert a stalled contract in just 10 days. Their buyer network is incredible and the coaching gave me confidence to negotiate better deals.',
      achievement: 'Converted 5 contracts in first month'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Wholesale Real Estate',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: 'The Elite package transformed my business. Having direct access to their team and buyer network increased my closing rate by 300%. Worth every penny.',
      achievement: 'Increased closing rate by 300%'
    },
    {
      name: 'Jennifer Kim',
      role: 'New Real Estate Agent',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
      quote: 'As a new agent, I was overwhelmed with contract structuring. Their coaching and templates made everything clear. I closed my first deal within 3 weeks of joining.',
      achievement: 'First deal closed in 3 weeks'
    }
  ];

  return (
    <section className="bg-slate-900 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Success <span className="text-amber-400">Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See how our clients are transforming their real estate businesses with expert 
            coaching and proven systems.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-2xl p-8 border border-gray-700 hover:border-amber-400 transition-all hover:scale-105"
            >
              <div className="text-amber-400 mb-6">
                <Quote className="w-8 h-8" />
              </div>
              
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-gray-400">{testimonial.role}</p>
                  <div className="flex items-center gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 bg-slate-700 rounded-lg p-4">
                <p className="text-amber-400 font-semibold text-sm">RESULT:</p>
                <p className="text-white font-bold">{testimonial.achievement}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
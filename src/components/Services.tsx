import React from 'react';
import { Check, Star, Crown, Zap } from 'lucide-react';

const Services = () => {
  const packages = [
    {
      name: 'Starter',
      icon: <Zap className="w-8 h-8 text-amber-400" />,
      price: 'Starting at $297',
      description: 'Perfect for getting started with deal structuring',
      features: [
        'Basic deal review & structuring',
        'Email support',
        'Deal submission templates',
        'Basic buyer matching',
        'Contract review checklist'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Growth',
      icon: <Star className="w-8 h-8 text-amber-400" />,
      price: 'Starting at $597',
      description: 'Comprehensive support for scaling your deals',
      features: [
        'Advanced deal structuring',
        'Priority buyer matching',
        'Bi-weekly coaching calls',
        'Contract negotiation support',
        'Market analysis reports',
        'Direct phone support'
      ],
      cta: 'Choose Growth',
      popular: true
    },
    {
      name: 'Elite',
      icon: <Crown className="w-8 h-8 text-amber-400" />,
      price: 'Contact for pricing',
      description: 'White-glove service for high-volume professionals',
      features: [
        'Custom deal structuring',
        'Exclusive buyer network access',
        'Weekly 1-on-1 coaching',
        'Legal document review',
        'Personal account manager',
        'Priority deal placement',
        '24/7 support hotline'
      ],
      cta: 'Contact Us',
      popular: false
    }
  ];

  return (
    <section id="services" className="bg-slate-800 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Choose Your <span className="text-amber-400">Coaching Package</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Whether you're just starting or scaling to new heights, we have the perfect package 
            to accelerate your real estate contract conversion success.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-6">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`relative bg-slate-900 rounded-2xl p-8 border transition-all hover:scale-105 ${
                pkg.popular 
                  ? 'border-amber-400 shadow-2xl shadow-amber-400/20' 
                  : 'border-gray-700 hover:border-amber-400'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-amber-400 text-slate-900 px-6 py-2 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </div>
                </div>
              )}
              
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  {pkg.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-3xl font-bold text-amber-400 mb-4">{pkg.price}</div>
                <p className="text-gray-300">{pkg.description}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3 text-gray-300">
                    <Check className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
                pkg.popular
                  ? 'bg-amber-500 hover:bg-amber-400 text-slate-900'
                  : 'border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-slate-900'
              }`}>
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
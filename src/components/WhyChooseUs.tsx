import React from 'react';
import { Award, Clock, Users, Shield, TrendingUp, Headphones } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: '10+ Years Experience',
      description: 'Decade of proven success in real estate deal structuring and conversion'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Vetted Buyer Network',
      description: 'Exclusive access to pre-qualified investors and buyers ready to close'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Fast Turnaround',
      description: '24-hour deal review and rapid connection to qualified buyers'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Transparent Communication',
      description: 'Clear updates, honest feedback, and complete deal transparency'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Tailored Coaching',
      description: 'Personalized guidance based on your experience level and goals'
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'Ongoing Support',
      description: 'Continuous support from deal submission through successful closing'
    }
  ];

  return (
    <section className="bg-slate-800 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose <span className="text-amber-400">DispoDragons</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We don't just help you close deals – we build lasting relationships and 
            provide the expertise you need to succeed in competitive real estate markets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-xl p-6 border border-gray-700 hover:border-amber-400 transition-all hover:scale-105 group"
            >
              <div className="text-amber-400 mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-slate-900 rounded-2xl p-8 border border-gray-700 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-amber-400 mb-2">500+</div>
                <p className="text-gray-300">Deals Closed</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-400 mb-2">94%</div>
                <p className="text-gray-300">Success Rate</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-amber-400 mb-2">$50M+</div>
                <p className="text-gray-300">in Transactions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
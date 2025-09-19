import React from 'react';
import { Upload, Search, Users, DollarSign } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: <Upload className="w-12 h-12" />,
      title: 'Submit Your Deal',
      description: 'Upload your contract details through our secure portal. Our team reviews every submission within 24 hours.'
    },
    {
      icon: <Search className="w-12 h-12" />,
      title: 'We Review & Structure',
      description: 'Our experts analyze your deal, optimize the structure, and identify the best conversion strategies.'
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Match to Investor / Buyer',
      description: 'We connect your deal with qualified investors and buyers from our extensive vetted network.'
    },
    {
      icon: <DollarSign className="w-12 h-12" />,
      title: 'Close & Earn Commission',
      description: 'Guide the deal to closing with our support and earn your commission faster than ever before.'
    }
  ];

  return (
    <section id="process" className="bg-slate-900 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            How It <span className="text-amber-400">Works</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our proven 4-step process transforms your real estate contracts into revenue streams 
            with speed, efficiency, and expert guidance every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="bg-slate-800 border-2 border-gray-700 group-hover:border-amber-400 rounded-2xl p-6 transition-all group-hover:scale-105">
                  <div className="text-amber-400 flex justify-center mb-4">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 bg-amber-400 text-slate-900 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
              <p className="text-gray-300 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105">
            Start Your First Deal
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
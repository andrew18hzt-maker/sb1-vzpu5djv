import React, { useState } from 'react';
import { Download, CheckCircle } from 'lucide-react';

const LeadMagnet = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section id="resources" className="bg-slate-800 py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 lg:p-12 border border-gray-700">
          <div className="mb-8">
            <div className="bg-amber-400 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Download className="w-8 h-8 text-slate-900" />
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Free <span className="text-amber-400">Deal Structuring</span> Checklist
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Get our proven 47-point checklist that our experts use to structure 
              profitable real estate deals. Download instantly and start using today.
            </p>
          </div>

          <div className="max-w-md mx-auto">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-gray-600 text-white placeholder-gray-400 focus:border-amber-400 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 border border-gray-600 text-white placeholder-gray-400 focus:border-amber-400 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-900 px-6 py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2"
                >
                  <Download size={20} />
                  Download Now - It's Free
                </button>
              </form>
            ) : (
              <div className="bg-green-900/30 border border-green-400 rounded-lg p-6">
                <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-4" />
                <h3 className="text-green-400 font-bold text-lg mb-2">Success!</h3>
                <p className="text-gray-300">Check your email for the download link.</p>
              </div>
            )}
          </div>

          <p className="text-sm text-gray-400 mt-6">
            No spam, ever. Unsubscribe at any time. By downloading, you agree to receive 
            occasional emails about real estate tips and DispoDragons services.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnet;
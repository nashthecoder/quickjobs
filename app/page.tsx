'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Search, Lightbulb, Zap, TrendingUp } from 'lucide-react';

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const formData = new FormData(e.currentTarget);
      
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        company: formData.get('company'),
        traction: formData.get('traction'),
        challenge: formData.get('challenge'),
        timeline: formData.get('timeline') || 'Not specified',
        budget: formData.get('budget') || 'Not specified',
        source: formData.get('source') || 'Unknown',
        timestamp: new Date().toLocaleString()
      };

      const url = new URL('https://script.google.com/macros/s/AKfycbxf4xDZ3qvXANn3By246PCj6SudRQumTtJ-lOPqSnzg1r5rIASiIg9MeA_Zi3-aFrEEUw/exec');
      Object.keys(data).forEach(key => url.searchParams.append(key, data[key as keyof typeof data] as string));

      await fetch(url.toString(), {
        method: 'POST',
        mode: 'no-cors',
      });

      setIsSuccess(true);
      formRef.current?.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <style jsx global>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          letter-spacing: 0;
        }
        
        h1, h2, h3 {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          font-weight: 700;
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        .proof-item:nth-child(1) { animation: slideIn 0.6s ease-out 0.2s forwards; opacity: 0; }
        .proof-item:nth-child(2) { animation: slideIn 0.6s ease-out 0.4s forwards; opacity: 0; }
        .proof-item:nth-child(3) { animation: slideIn 0.6s ease-out 0.6s forwards; opacity: 0; }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }
        
        .animate-fadeInUp-delay {
          animation: fadeInUp 0.8s ease-out 0.3s both;
        }
        
        .feature-card:hover {
          transform: translateY(-4px);
          border-color: #1a1a1a;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }
        
        .submit-btn.loading {
          position: relative;
          color: transparent;
        }
        
        .submit-btn.loading::after {
          content: '';
          position: absolute;
          width: 16px;
          height: 16px;
          top: 50%;
          left: 50%;
          margin-left: -8px;
          margin-top: -8px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 0.8s linear infinite;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="relative z-10 max-w-5xl mx-auto px-5">
        <nav className="flex justify-between items-center py-4 mb-16 animate-fadeInUp">
          <div className="flex items-center gap-3">
            <img src="/images/tichlabs.png" alt="Tich Labs" className="h-40 w-auto" />
          </div>
          <a
            href="#form"
            className="px-6 py-2.5 bg-[#690937] text-white rounded text-sm font-semibold hover:bg-[#7a0a42] transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            Apply Now
          </a>
        </nav>

        <section className="mb-20 animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-tight mb-5">
            Product works. But users don&apos;t show up. Or leave.{' '}
            <span className="bg-gradient-to-r from-[#690937] to-[#8b0f47] bg-clip-text text-transparent">Let&apos;s fix that.</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-2xl">
            Most early-stage products fail not because they&apos;re broken, but because the people using them never understand why they&apos;re valuable. I help you find where users get confused, stuck, or bored — then fix it.
          </p>

          <div className="space-y-3 mb-10">
            {[
              'Built NairobiTalks civic platform in 1.5 days with World Bank & Nairobi County',
              'Designed for real constraints: 0.07% participation baseline → built swipe interface for low-literacy, low-bandwidth users',
              'Lead product & UX across Njiapanda, AskRafikey, and Njiapanda — shipped across web, mobile, and exploring GovTech (no-code)'
            ].map((item, i) => (
              <div key={i} className="proof-item flex gap-3 items-start">
                <div className="w-5 h-5 bg-[#2d7a3e] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <p className="text-gray-500 text-sm">{item}</p>
              </div>
            ))}
          </div>

          <a
            href="#form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#690937] text-white rounded text-base font-semibold hover:bg-[#7a0a42] transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start Your Sprint
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </section>

        <section className="bg-[#fafafa] rounded-[20px] p-10 md:p-14 mb-20 animate-fadeInUp-delay">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">What You Get (3–5 Days)
            <span className="block w-16 h-1 bg-[#690937] mx-auto mt-3 rounded-full"></span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Search, title: "Spot What's Broken", desc: 'I watch real users. Where do they get confused? Where do they drop off?' },
              { icon: Lightbulb, title: 'Design Better Flows', desc: 'Sketch new interactions — starting from why users actually struggle, not guesses' },
              { icon: Zap, title: 'Ship Fast', desc: "Build the fix immediately. We're not writing reports. We're shipping." },
              { icon: TrendingUp, title: 'Measure Impact', desc: 'Track retention, engagement, or whatever metric matters to you before I leave' }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="feature-card bg-white p-6 rounded border border-gray-200 transition-all duration-300 cursor-default">
                  <div className="w-12 h-12 bg-[#690937] rounded flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section id="form" className="mb-16 animate-fadeInUp-delay">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Let&apos;s diagnose what&apos;s wrong.</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Tell me about your product, where users are struggling, and what you&apos;re trying to fix. I&apos;ll work with you for 3–5 days.
            </p>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-white rounded-[20px] border border-gray-200 p-6 md:p-10 max-w-xl mx-auto shadow-sm"
          >
            {isSuccess && (
              <div className="mb-5 p-4 bg-green-50 rounded-lg border-l-4 border-[#2d7a3e] text-green-800 font-medium">
                ✓ Got it! We&apos;ll reach out within 24 hours.
              </div>
            )}

            {error && (
              <div className="mb-5 p-4 bg-red-50 rounded-lg border-l-4 border-red-500 text-red-800 font-medium">
                ✗ Something went wrong. Please try again.
              </div>
            )}

            <div className="space-y-5">
              {[
                { name: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe', required: true },
                { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', required: true },
                { name: 'company', label: "What's your product called?", type: 'text', placeholder: 'e.g., Notion API wrapper, AI email tool', required: true },
                { name: 'traction', label: 'How many users do you have right now?', type: 'text', placeholder: 'e.g., 500 users, 50 beta testers, early idea stage', required: true }
              ].map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.name} className="block text-sm font-bold text-gray-900 mb-2">
                    {field.label} {field.required && '*'}
                  </label>
                  <input
                    id={field.name}
                    type={field.type}
                    name={field.name}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-all focus:outline-none focus:border-[#690937] focus:ring-2 focus:ring-[#690937]/20 bg-white"
                  />
                </div>
              ))}

              <div>
                <label htmlFor="challenge" className="block text-sm font-bold text-gray-900 mb-2">
                  What&apos;s the main thing that feels broken or stuck? *
                </label>
                <textarea
                  id="challenge"
                  name="challenge"
                  required
                  rows={4}
                  placeholder="e.g., Users sign up but don't come back / Can't get past 10 users"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-all focus:outline-none focus:border-[#690937] focus:ring-2 focus:ring-[#690937]/20 resize-none bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="timeline" className="block text-sm font-bold text-gray-900 mb-2">When do you want to start?</label>
                  <input
                    id="timeline"
                    type="date"
                    name="timeline"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-all focus:outline-none focus:border-[#690937] focus:ring-2 focus:ring-[#690937]/20 bg-white"
                  />
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-bold text-gray-900 mb-2">What&apos;s your budget?</label>
                  <input
                    id="budget"
                    type="text"
                    name="budget"
                    placeholder="e.g., $2k-5k, flexible"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-all focus:outline-none focus:border-[#690937] focus:ring-2 focus:ring-[#690937]/20 bg-white"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="source" className="block text-sm font-bold text-gray-900 mb-2">How did you find out about this? *</label>
                <select
                  id="source"
                  name="source"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-all focus:outline-none focus:border-[#690937] focus:ring-2 focus:ring-[#690937]/20 bg-white"
                >
                  <option value="">-- Select one --</option>
                  <option value="LinkedIn">LinkedIn post</option>
                  <option value="LinkedIn DM">LinkedIn DM</option>
                  <option value="Email">Email</option>
                  <option value="Referral">Friend / Referral</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-btn w-full py-3.5 bg-[#690937] text-white rounded text-base font-semibold transition-all hover:bg-[#7a0a42] hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? 'Submitting...' : 'Apply for Sprint'}
              </button>

              <p className="text-center text-sm text-gray-600 mt-2">
                We respect your privacy. No spam, no BS.
              </p>
            </div>
          </form>
        </section>
      </div>

      <footer className="relative z-10 text-center py-10 border-t border-gray-200 mt-16">
        <img src="/images/tichlabs.png" alt="Tich Labs" className="h-28 w-auto mx-auto mb-3" />
        <p className="text-gray-500 text-sm">&copy; 2026 Tich Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}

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
        timeline: 'Not specified',
        budget: 'Not specified',
        source: 'QuickJobs Landing Page',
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
            Your product works. But users don&apos;t show up — or don&apos;t stay.{' '}
            <span className="bg-gradient-to-r from-[#690937] to-[#8b0f47] bg-clip-text text-transparent">
              Let&apos;s fix that.
            </span>
          </h1>

          <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-2xl">
            Most early-stage products don&apos;t fail because they&apos;re broken.
            <br />
            They fail because users don&apos;t understand the value—or get stuck along the way.
            <br /><br />
            I help you find exactly where that happens—and fix it fast.
          </p>

          <p className="text-sm font-semibold text-gray-700 mb-4">
            I&apos;ve done this in real, messy environments:
          </p>

          <div className="space-y-3 mb-6">
            {[
              'Built NairobiTalks civic platform in 1.5 days with World Bank & Nairobi County',
              'Designed for extreme constraints: 0.07% participation baseline → swipe interface for low-literacy, low-bandwidth users',
              'Led product & UX across Njiapanda and AskRafikey — shipped across web & mobile'
            ].map((item, i) => (
              <div key={i} className="proof-item flex gap-3 items-start">
                <div className="w-5 h-5 bg-[#2d7a3e] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <p className="text-gray-500 text-sm">{item}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-500 mb-8 max-w-xl">
            I&apos;ve worked with products at the 50–150 user stage—where traction is unclear and small changes make the biggest difference.
          </p>

          <a
            href="#form"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#690937] text-white rounded text-base font-semibold hover:bg-[#7a0a42] transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Start Your 3–5 Day Sprint
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>

          <p className="mt-3 text-sm text-gray-500">
            Limited to 3–5 teams over the next 2 weeks
          </p>
        </section>

        <section className="bg-[#fafafa] rounded-[20px] p-10 md:p-14 mb-20 animate-fadeInUp-delay">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            What You Get (3–5 Days)
            <span className="block w-16 h-1 bg-[#690937] mx-auto mt-3 rounded-full"></span>
          </h2>

          <p className="text-center text-gray-600 mb-10 max-w-xl mx-auto">
            This is not a report. You leave with clarity—and real fixes shipped.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Search, title: "Spot What's Broken", desc: 'See exactly where users get confused or drop off' },
              { icon: Lightbulb, title: 'Design Better Flows', desc: 'Fix UX based on real behaviour—not assumptions' },
              { icon: Zap, title: 'Ship Fast', desc: "We implement improvements immediately" },
              { icon: TrendingUp, title: 'Measure Impact', desc: 'Track what changes and what improves' }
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let&apos;s fix what&apos;s blocking your product.
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Tell me where users are struggling. I&apos;ll help you diagnose and fix it in 3–5 days.
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Typical sprint range: $250–$400 depending on scope
            </p>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bg-white rounded-[20px] border border-gray-200 p-6 md:p-10 max-w-xl mx-auto shadow-sm"
          >
            {isSuccess && (
              <div className="mb-5 p-4 bg-green-50 rounded-lg border-l-4 border-[#2d7a3e] text-green-800 font-medium">
                ✓ Got it! I&apos;ll reach out within 24 hours.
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
                { name: 'company', label: "What's your product called?", type: 'text', placeholder: 'e.g., SaaS tool, marketplace, mobile app', required: true },
                { name: 'traction', label: 'How many users do you have right now?', type: 'text', placeholder: 'e.g., 50 users, 200 signups, early stage', required: true }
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
                  What feels broken or stuck? *
                </label>
                <textarea
                  id="challenge"
                  name="challenge"
                  required
                  rows={4}
                  placeholder="e.g., Users sign up but don&apos;t return, unclear onboarding, low engagement"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base transition-all focus:outline-none focus:border-[#690937] focus:ring-2 focus:ring-[#690937]/20 resize-none bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-btn w-full py-3.5 bg-[#690937] text-white rounded text-base font-semibold transition-all hover:bg-[#7a0a42] hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {isSubmitting ? 'Submitting...' : 'Apply for a 3–5 Day Sprint'}
              </button>

              <p className="text-center text-sm text-gray-600 mt-2">
                Takes 2–3 minutes. No spam. No BS.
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

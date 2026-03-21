'use client';

import { useState } from 'react';

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setIsSuccess(false);

    try {
      const form = e.currentTarget;
      const data = {
        name: (form.elements.namedItem('name') as HTMLInputElement).value,
        email: (form.elements.namedItem('email') as HTMLInputElement).value,
        company: (form.elements.namedItem('company') as HTMLInputElement).value,
        traction: (form.elements.namedItem('traction') as HTMLInputElement).value,
        challenge: (form.elements.namedItem('challenge') as HTMLTextAreaElement).value,
        timeline: 'Not specified',
        budget: 'Not specified',
        source: 'Tich Labs Landing Page',
        timestamp: new Date().toLocaleString()
      };

      const url = new URL('https://script.google.com/macros/s/AKfycbxf4xDZ3qvXANn3By246PCj6SudRQumTtJ-lOPqSnzg1r5rIASiIg9MeA_Zi3-aFrEEUw/exec');
      Object.keys(data).forEach(k => url.searchParams.append(k, data[k as keyof typeof data]));

      await fetch(url.toString(), { method: 'POST', mode: 'no-cors' });
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif", background: "#fff", color: "#111", lineHeight: 1.6, minHeight: "100vh" }}>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .wrap { max-width: 960px; margin: 0 auto; padding: 0 20px; }
        nav {
          display: flex; justify-content: space-between; align-items: center;
          padding: 16px 0 0; margin-bottom: 64px;
          animation: fadeInUp 0.8s ease-out;
        }
        .logo { font-size: 1.4rem; font-weight: 700; color: #690937; letter-spacing: -0.5px; }
        .nav-cta {
          padding: 10px 24px; background: #690937; color: #fff;
          border-radius: 6px; font-size: 0.85rem; font-weight: 600;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .nav-cta:hover { background: #7a0a42; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(105,9,55,0.25); }
        .hero { margin-bottom: 80px; animation: fadeInUp 0.8s ease-out; }
        .pill {
          display: inline-block; background: #f9f9f9; border: 1px solid #e5e7eb;
          color: #6b7280; font-size: 0.8rem;
          padding: 4px 14px; border-radius: 99px; margin-bottom: 20px;
        }
        .hero h1 {
          font-size: clamp(2rem, 5vw, 3.5rem);
          font-weight: 700; line-height: 1.15; margin-bottom: 20px;
        }
        .sub { font-size: 1.05rem; color: #6b7280; max-width: 600px; margin-bottom: 32px; line-height: 1.7; }
        .proof-list { list-style: none; margin-bottom: 32px; }
        .proof-list li {
          display: flex; gap: 12px; align-items: flex-start;
          margin-bottom: 12px; font-size: 0.875rem; color: #6b7280; line-height: 1.5;
          opacity: 0;
        }
        .proof-list li:nth-child(1) { animation: slideIn 0.6s ease-out 0.2s forwards; }
        .proof-list li:nth-child(2) { animation: slideIn 0.6s ease-out 0.4s forwards; }
        .proof-list li:nth-child(3) { animation: slideIn 0.6s ease-out 0.6s forwards; }
        .check {
          flex-shrink: 0; width: 20px; height: 20px;
          background: #2d7a3e; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin-top: 2px; font-size: 10px; color: #fff; font-weight: 700;
        }
        .cta {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 16px 32px; background: #690937; color: #fff;
          border-radius: 6px; font-size: 1rem; font-weight: 600;
          text-decoration: none;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s; margin-bottom: 12px;
        }
        .cta:hover { background: #7a0a42; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(105,9,55,0.3); }
        .cta-note { font-size: 0.825rem; color: #9ca3af; display: block; margin-top: 10px; }
        .section { margin-bottom: 56px; animation: fadeInUp 0.8s ease-out 0.3s both; }
        .section-label {
          font-size: 0.7rem; font-weight: 600; letter-spacing: 0.1em;
          text-transform: uppercase; color: #9ca3af; margin-bottom: 6px;
        }
        .section h2 { font-size: 1.35rem; font-weight: 700; margin-bottom: 20px; }
        .divider { border: none; border-top: 1px solid #f3f4f6; margin: 48px 0; }
        .steps { list-style: none; counter-reset: step; }
        .steps li {
          counter-increment: step;
          display: flex; gap: 16px; align-items: flex-start; margin-bottom: 20px;
        }
        .steps li::before {
          content: counter(step);
          flex-shrink: 0; width: 28px; height: 28px;
          border-radius: 50%; background: #f3f4f6; border: 1px solid #e5e7eb;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.8rem; font-weight: 600; color: #6b7280; margin-top: 2px;
        }
        .steps li strong { display: block; font-size: 0.95rem; font-weight: 600; margin-bottom: 4px; }
        .steps li span { font-size: 0.875rem; color: #6b7280; line-height: 1.55; }
        .who-list { list-style: none; }
        .who-list li {
          display: flex; gap: 12px; align-items: flex-start;
          font-size: 0.875rem; color: #6b7280; margin-bottom: 10px; line-height: 1.5;
        }
        .proof-cards {
          display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px;
        }
        @media (max-width: 480px) { .proof-cards { grid-template-columns: 1fr; } }
        .proof-card { background: #fafafa; border: 1px solid #e5e7eb; border-radius: 12px; padding: 20px; }
        .proof-card .metric { font-size: 2rem; font-weight: 700; color: #690937; margin-bottom: 6px; }
        .proof-card .desc { font-size: 0.825rem; color: #6b7280; line-height: 1.5; }
        .quote {
          border-left: 3px solid #690937; padding: 16px 20px; background: #fafafa; border-radius: 0 8px 8px 0;
        }
        .quote p { font-size: 0.9rem; color: #6b7280; line-height: 1.65; font-style: italic; }
        .quote .attr { font-size: 0.775rem; color: #9ca3af; margin-top: 8px; font-style: normal; }
        .form-section { margin-bottom: 64px; animation: fadeInUp 0.8s ease-out 0.3s both; }
        .form-header { text-align: center; margin-bottom: 32px; }
        .form-header h2 { font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 700; margin-bottom: 12px; }
        .form-header p { color: #6b7280; max-width: 440px; margin: 0 auto 6px; }
        .form-header .price { font-size: 0.825rem; color: #9ca3af; }
        .scarcity {
          background: #fff8f0; border: 1px solid #f5c4b3; border-radius: 8px; padding: 12px 16px;
          font-size: 0.825rem; color: #993c1d; margin-bottom: 24px; display: flex; gap: 8px; align-items: center;
        }
        form {
          background: #fff; border-radius: 20px; border: 1px solid #e5e7eb;
          padding: 40px; max-width: 560px; margin: 0 auto;
          box-shadow: 0 1px 8px rgba(0,0,0,0.05);
        }
        @media (max-width: 640px) { form { padding: 24px; } }
        .field { margin-bottom: 20px; }
        .field label { display: block; font-size: 0.85rem; font-weight: 700; color: #111; margin-bottom: 8px; }
        .field input, .field textarea {
          width: 100%; padding: 12px 16px; border: 1px solid #d1d5db; border-radius: 8px;
          font-size: 1rem; font-family: inherit;
          transition: border-color 0.2s, box-shadow 0.2s; outline: none; background: #fff; color: #111;
        }
        .field input:focus, .field textarea:focus {
          border-color: #690937; box-shadow: 0 0 0 3px rgba(105,9,55,0.12);
        }
        .field textarea { resize: none; }
        .submit-btn {
          width: 100%; padding: 14px; background: #690937; color: #fff;
          border: none; border-radius: 6px; font-size: 1rem; font-weight: 600; font-family: inherit;
          cursor: pointer; margin-top: 8px;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .submit-btn:hover { background: #7a0a42; transform: translateY(-2px); box-shadow: 0 6px 20px rgba(105,9,55,0.3); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .form-note { text-align: center; font-size: 0.825rem; color: #9ca3af; margin-top: 12px; }
        footer {
          text-align: center; padding: 40px 20px;
          border-top: 1px solid #e5e7eb; margin-top: 64px;
        }
        footer .brand { font-size: 1.2rem; font-weight: 700; color: #690937; margin-bottom: 8px; }
        footer p { font-size: 0.825rem; color: #9ca3af; }
      `}</style>

      <div className="wrap">
        <nav>
          <span className="logo">Tich Labs</span>
          <a href="#form" className="nav-cta">Apply Now</a>
        </nav>

        <section className="hero">
          <div className="pill">Open for 3–5 products · Next 2 weeks only</div>
          <h1>You built it. Users sign up. Then nothing.</h1>
          <p className="sub">
            I help early-stage founders figure out exactly where users drop off — and ship the fixes together in 3–5 days. Not a report. Real changes, real fast.
          </p>

          <ul className="proof-list">
            <li>
              <span className="check">✓</span>
              Built a rapid prototype for NairobiTalks with World Bank &amp; Nairobi County in 1.5 days — grounded in stakeholder interviews and designed for low-literacy, low-bandwidth users
            </li>
            <li>
              <span className="check">✓</span>
              Product and UX lead at Njiapanda and AskRafikey — responsible for design, decisions, and direction across web and mobile
            </li>
            <li>
              <span className="check">✓</span>
              I work with early-stage products post-launch, where the gap between &ldquo;live&rdquo; and &ldquo;working&rdquo; is still wide open
            </li>
          </ul>

          <a href="#form" className="cta">Start your sprint →</a>
          <span className="cta-note">Typical investment: $250–$400 · Limited to 3–5 products this fortnight</span>
        </section>

        <div className="section">
          <div className="section-label">What you get</div>
          <h2>In 3–5 days, we ship this together</h2>
          <ol className="steps">
            <li>
              <div>
                <strong>A clear diagnosis</strong>
                <span>We map your user journey and find the exact moments where people drop off, get confused, or lose interest. No guessing.</span>
              </div>
            </li>
            <li>
              <div>
                <strong>Prioritised fixes — not a wishlist</strong>
                <span>You get 3–5 changes ranked by impact. We focus on what moves the needle for retention and conversion, not what looks nice.</span>
              </div>
            </li>
            <li>
              <div>
                <strong>Real improvements shipped</strong>
                <span>We don&apos;t just hand you a doc. We work with you to implement the highest-impact changes before the sprint ends.</span>
              </div>
            </li>
            <li>
              <div>
                <strong>A playbook you can run with</strong>
                <span>You leave knowing what to do next — and why. No dependency on me to keep moving forward.</span>
              </div>
            </li>
          </ol>
        </div>

        <hr className="divider" />

        <div className="section">
          <div className="section-label">Who this is for</div>
          <h2>This works best if you&apos;re here</h2>
          <ul className="who-list">
            <li><span className="check">✓</span> You&apos;ve launched and have active users</li>
            <li><span className="check">✓</span> Something feels stuck — low return visits, messy onboarding, unclear value</li>
            <li><span className="check">✓</span> You want fast answers, not a 6-week consulting project</li>
            <li><span className="check">✓</span> You&apos;re building a SaaS, marketplace, civic platform, or mobile app</li>
          </ul>
        </div>

        <hr className="divider" />

        <div className="section">
          <div className="section-label">Track record</div>
          <h2>Where I&apos;ve done this before</h2>
          <div className="proof-cards">
            <div className="proof-card">
              <div className="metric">1.5 days</div>
              <div className="desc">Prototype for NairobiTalks — built from stakeholder validation, designed for low-literacy and low-bandwidth users</div>
            </div>
            <div className="proof-card">
              <div className="metric">2 products</div>
              <div className="desc">Product and UX lead at Njiapanda and AskRafikey — design, decisions, and direction across web and mobile</div>
            </div>
          </div>
          <div className="quote">
            <p>&ldquo;Most early-stage products don&apos;t fail because they&apos;re broken. They fail because users don&apos;t understand the value — or get stuck along the way.&rdquo;</p>
            <div className="attr">— What I see over and over</div>
          </div>
        </div>

        <hr className="divider" />

        <section id="form" className="form-section">
          <div className="form-header">
            <h2>Let&apos;s fix what&apos;s blocking your product.</h2>
            <p>Tell me where users are struggling. I&apos;ll help you diagnose and fix it in 3–5 days.</p>
            <p className="price">Typical sprint range: $250–$400 depending on scope</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="scarcity">⏳ 3–5 spots available over the next 2 weeks</div>

            {isSuccess && (
              <div style={{ marginBottom: 20, padding: 16, background: "#f0fdf4", borderLeft: "4px solid #2d7a3e", borderRadius: 8, color: "#166534", fontWeight: 600 }}>
                ✓ Got it! I&apos;ll reach out within 24 hours.
              </div>
            )}

            {error && (
              <div style={{ marginBottom: 20, padding: 16, background: "#fef2f2", borderLeft: "4px solid #ef4444", borderRadius: 8, color: "#991b1b", fontWeight: 600 }}>
                ✗ Something went wrong. Please try again.
              </div>
            )}

            <div className="field">
              <label htmlFor="name">Your Name *</label>
              <input type="text" id="name" name="name" placeholder="John Doe" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email Address *</label>
              <input type="email" id="email" name="email" placeholder="john@example.com" required />
            </div>
            <div className="field">
              <label htmlFor="company">What&apos;s your product called? *</label>
              <input type="text" id="company" name="company" placeholder="e.g., SaaS tool, marketplace, mobile app" required />
            </div>
            <div className="field">
              <label htmlFor="traction">How many users do you have right now? *</label>
              <input type="text" id="traction" name="traction" placeholder="e.g., 50 users, 200 signups, early stage" required />
            </div>
            <div className="field">
              <label htmlFor="challenge">What feels broken or stuck? *</label>
              <textarea id="challenge" name="challenge" rows={4} placeholder="e.g., Users sign up but don&apos;t return, unclear onboarding, low engagement" required />
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Apply for a 3–5 Day Sprint'}
            </button>
            <p className="form-note">Takes 2–3 minutes. No spam. No BS.</p>
          </form>
        </section>
      </div>

      <footer>
        <div className="brand">Tich Labs</div>
        <p>&copy; 2026 Tich Labs. All rights reserved.</p>
      </footer>
    </div>
  );
}

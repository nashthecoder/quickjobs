'use client';

import { useState } from 'react';

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: false,
    email: false,
    company: false,
    traction: false,
    challenge: false
  });

  const handleInputFocus = (field: string) => {
    setFormData(prev => ({ ...prev, [field]: true }));
  };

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
      setFormData({ name: false, email: false, company: false, traction: false, challenge: false });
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
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .wrap { max-width: 960px; margin: 0 auto; padding: 0 20px; }
        
        /* STICKY NAV */
        .sticky-nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #f3f4f6;
          animation: fadeInUp 0.8s ease-out;
        }
        .sticky-nav .wrap {
          display: flex; justify-content: space-between; align-items: center;
          padding-top: 12px; padding-bottom: 12px;
        }
        .logo { font-size: 1.4rem; font-weight: 700; color: #690937; letter-spacing: -0.5px; display: flex; align-items: center; gap: 12px; }
        .brand-logo {
          height: 32px; width: auto;
        }
        .founder-pic {
          width: 48px; height: 48px; border-radius: 50%;
          object-fit: cover; border: 2px solid #fff;
          box-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }
        .social-links { display: flex; gap: 12px; margin-left: auto; margin-right: 16px; }
        .social-links a {
          width: 32px; height: 32px; border-radius: 50%;
          background: #f3f4f6; display: flex; align-items: center; justify-content: center;
          color: #6b7280; transition: all 0.2s; text-decoration: none; font-size: 0.8rem;
        }
        .social-links a:hover { background: #690937; color: #fff; transform: translateY(-2px); }
        .nav-cta {
          padding: 10px 24px; background: #690937; color: #fff;
          border-radius: 6px; font-size: 0.9rem; font-weight: 600;
          text-decoration: none; transition: all 0.2s;
        }
        .nav-cta:hover { background: #7a0a42; transform: translateY(-2px); box-shadow: 0 4px 16px rgba(105,9,55,0.25); }
        
        /* HERO */
        .hero { 
          margin-bottom: 80px; animation: fadeInUp 0.8s ease-out;
          background: linear-gradient(180deg, #fafafa 0%, #fff 100%);
          margin: -20px -20px 80px;
          padding: 60px 20px 40px;
          border-radius: 0 0 40px 40px;
        }
        .hero .wrap { max-width: 960px; }
        .hero-content { display: flex; gap: 40px; align-items: flex-start; }
        .hero-text { flex: 1; }
        .hero-image { flex-shrink: 0; }
        .hero-image img {
          width: 140px; height: 140px; border-radius: 20px;
          object-fit: cover; border: 4px solid #fff;
          box-shadow: 0 8px 32px rgba(0,0,0,0.15);
        }
        @media (max-width: 640px) {
          .hero-content { flex-direction: column-reverse; align-items: center; text-align: center; }
          .hero-image img { width: 120px; height: 120px; }
        }
        .pill {
          display: inline-block; background: #fff; border: 1px solid #e5e7eb;
          color: #690937; font-size: 0.9rem; font-weight: 600;
          padding: 6px 16px; border-radius: 99px; margin-bottom: 20px;
          animation: pulse 2s ease-in-out infinite;
        }
        .hero h1 {
          font-size: clamp(2.4rem, 6vw, 4rem);
          font-weight: 700; line-height: 1.15; margin-bottom: 20px;
        }
        .hero h1 .highlight { color: #690937; }
        .hero h1 .action { display: block; font-size: clamp(1.8rem, 4vw, 2.8rem); color: #690937; margin-top: 8px; }
        .sub { font-size: 1.25rem; color: #4b5563; max-width: 620px; margin-bottom: 32px; line-height: 1.7; }
        .proof-list { list-style: none; margin-bottom: 32px; }
        .proof-list li {
          display: flex; gap: 12px; align-items: flex-start;
          margin-bottom: 12px; font-size: 1.05rem; color: #4b5563; line-height: 1.5;
          opacity: 0;
        }
        .proof-list li:nth-child(1) { animation: slideIn 0.6s ease-out 0.2s forwards; }
        .proof-list li:nth-child(2) { animation: slideIn 0.6s ease-out 0.4s forwards; }
        .proof-list li:nth-child(3) { animation: slideIn 0.6s ease-out 0.6s forwards; }
        .check {
          flex-shrink: 0; width: 22px; height: 22px;
          background: #2d7a3e; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin-top: 2px; font-size: 11px; color: #fff; font-weight: 700;
        }
        .cta {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 18px 36px; background: #690937; color: #fff;
          border-radius: 8px; font-size: 1.1rem; font-weight: 600;
          text-decoration: none; transition: all 0.2s; margin-bottom: 12px;
        }
        .cta:hover { background: #7a0a42; transform: translateY(-3px); box-shadow: 0 8px 24px rgba(105,9,55,0.35); }
        .cta-note { font-size: 1rem; color: #9ca3af; display: block; margin-top: 12px; }
        
        /* SECTIONS */
        .section { margin-bottom: 64px; animation: fadeInUp 0.8s ease-out 0.3s both; }
        .section-label {
          font-size: 0.8rem; font-weight: 600; letter-spacing: 0.12em;
          text-transform: uppercase; color: #690937; margin-bottom: 8px;
        }
        .section h2 { font-size: 1.8rem; font-weight: 700; margin-bottom: 24px; color: #111; }
        .divider { border: none; border-top: 1px solid #f3f4f6; margin: 48px 0; }
        
        /* STEPS */
        .steps { list-style: none; counter-reset: step; }
        .steps li {
          counter-increment: step;
          display: flex; gap: 20px; align-items: flex-start; margin-bottom: 24px;
          padding: 20px; background: #fafafa; border-radius: 12px; transition: all 0.2s;
        }
        .steps li:hover { transform: translateX(4px); background: #f3f4f6; }
        .steps li::before {
          content: counter(step);
          flex-shrink: 0; width: 36px; height: 36px;
          border-radius: 50%; background: #690937; border: none;
          display: flex; align-items: center; justify-content: center;
          font-size: 1rem; font-weight: 700; color: #fff; margin-top: 2px;
        }
        .steps li strong { display: block; font-size: 1.15rem; font-weight: 700; margin-bottom: 6px; color: #111; }
        .steps li span { font-size: 1.05rem; color: #4b5563; line-height: 1.6; }
        
        /* WHO LIST WITH ICONS */
        .who-list { list-style: none; }
        .who-list li {
          display: flex; gap: 16px; align-items: flex-start;
          font-size: 1.1rem; color: #374151; margin-bottom: 16px; line-height: 1.5;
          padding: 16px 20px; background: linear-gradient(135deg, #fafafa, #fff); border-radius: 10px;
          border: 1px solid #f3f4f6; transition: all 0.2s;
        }
        .who-list li:hover { border-color: #690937; transform: translateX(4px); }
        .who-icon {
          flex-shrink: 0; width: 28px; height: 28px;
          background: #690937; border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 0.8rem;
        }
        
        /* MID-PAGE CTA */
        .mid-cta {
          text-align: center; padding: 48px 24px;
          background: linear-gradient(135deg, #690937, #8b0f47);
          border-radius: 20px; margin: 48px 0;
        }
        .mid-cta h3 { color: #fff; font-size: 1.6rem; margin-bottom: 12px; }
        .mid-cta p { color: rgba(255,255,255,0.85); font-size: 1.05rem; margin-bottom: 24px; }
        .mid-cta .cta {
          background: #fff; color: #690937; margin-bottom: 0;
        }
        .mid-cta .cta:hover { background: #f9f9f9; transform: translateY(-3px); }
        
        /* PROOF CARDS */
        .proof-cards {
          display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px;
        }
        @media (max-width: 600px) { .proof-cards { grid-template-columns: 1fr; } }
        .proof-card { 
          background: #fff; border: 1px solid #e5e7eb; border-radius: 16px; padding: 24px;
          transition: all 0.3s; position: relative; overflow: hidden;
        }
        .proof-card::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 4px;
          background: linear-gradient(90deg, #690937, #8b0f47);
        }
        .proof-card:hover { transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.1); }
        .proof-card .metric { font-size: 2.4rem; font-weight: 800; color: #690937; margin-bottom: 8px; }
        .proof-card .desc { font-size: 1rem; color: #4b5563; line-height: 1.6; }
        .quote {
          border-left: 4px solid #690937; padding: 20px 24px; background: #fafafa; border-radius: 0 12px 12px 0;
        }
        .quote p { font-size: 1.1rem; color: #374151; line-height: 1.7; font-style: italic; }
        .quote .attr { font-size: 0.95rem; color: #6b7280; margin-top: 12px; font-style: normal; font-weight: 600; }
        
        /* FORM */
        .form-section { margin-bottom: 80px; animation: fadeInUp 0.8s ease-out 0.3s both; }
        .form-header { text-align: center; margin-bottom: 32px; }
        .form-header h2 { font-size: clamp(1.8rem, 3vw, 2.4rem); font-weight: 700; margin-bottom: 12px; }
        .form-header p { color: #4b5563; max-width: 480px; margin: 0 auto 8px; font-size: 1.1rem; }
        .form-header .price { font-size: 1.05rem; color: #690937; font-weight: 600; }
        .scarcity {
          background: linear-gradient(135deg, #fff8f0, #fff); border: 1px solid #f5c4b3; border-radius: 12px; padding: 16px 20px;
          font-size: 1rem; color: #993c1d; margin-bottom: 24px; display: flex; gap: 12px; align-items: center; font-weight: 500;
        }
        .scarcity-icon { font-size: 1.4rem; }
        form {
          background: #fff; border-radius: 24px; border: 1px solid #e5e7eb;
          padding: 48px; max-width: 600px; margin: 0 auto;
          box-shadow: 0 4px 24px rgba(0,0,0,0.06);
        }
        @media (max-width: 640px) { form { padding: 28px 20px; } }
        .field { margin-bottom: 24px; }
        .field label { display: block; font-size: 1rem; font-weight: 700; color: #111; margin-bottom: 10px; }
        .field label .required { color: #690937; }
        .field input, .field textarea {
          width: 100%; padding: 14px 18px; border: 2px solid #e5e7eb; border-radius: 10px;
          font-size: 1.05rem; font-family: inherit;
          transition: all 0.2s; outline: none; background: #fff; color: #111;
        }
        .field input:focus, .field textarea:focus {
          border-color: #690937; box-shadow: 0 0 0 4px rgba(105,9,55,0.1);
        }
        .field input.success, .field textarea.success {
          border-color: #2d7a3e; background: #f0fdf4;
        }
        .field textarea { resize: none; min-height: 120px; }
        .submit-btn {
          width: 100%; padding: 16px; background: #690937; color: #fff;
          border: none; border-radius: 10px; font-size: 1.1rem; font-weight: 700; font-family: inherit;
          cursor: pointer; margin-top: 8px; transition: all 0.2s;
        }
        .submit-btn:hover { background: #7a0a42; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(105,9,55,0.3); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .form-note { text-align: center; font-size: 0.95rem; color: #9ca3af; margin-top: 16px; }
        
        /* FOOTER */
        footer {
          text-align: center; padding: 48px 20px;
          border-top: 1px solid #e5e7eb; margin-top: 80px;
          background: #fafafa;
        }
        footer .brand { font-size: 1.3rem; font-weight: 700; color: #690937; margin-bottom: 12px; }
        footer p { font-size: 0.9rem; color: #9ca3af; }
        footer .social { display: flex; gap: 12px; justify-content: center; margin-top: 16px; }
        footer .social a {
          width: 36px; height: 36px; border-radius: 50%;
          background: #e5e7eb; display: flex; align-items: center; justify-content: center;
          color: #6b7280; transition: all 0.2s; text-decoration: none;
        }
        footer .social a:hover { background: #690937; color: #fff; }
      `}</style>

      {/* STICKY NAV */}
      <div className="sticky-nav">
        <div className="wrap">
          <div className="logo">
            <img src="/images/tichlabs.png" alt="Tich Labs" className="brand-logo" />
          </div>
          <div className="social-links">
            <a href="https://www.linkedin.com/in/naijeriatoweett/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href="https://x.com/NaijeriaToweett" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              X
            </a>
          </div>
          <a href="#form" className="nav-cta">Apply Now</a>
        </div>
      </div>

      <div className="hero">
        <div className="wrap">
          <div className="hero-content">
            <div className="hero-text">
              <div className="pill">Open for 3–5 products · Next 2 weeks only</div>
              <h1>
                You built it. Users sign up.{' '}
                <span className="highlight">Then nothing.</span>
                <span className="action">Let&apos;s fix that.</span>
              </h1>
              <p className="sub">
                I help early-stage founders figure out exactly where users drop off — and ship the fixes together in 3–5 days. Not a report. Real changes, real fast.
              </p>

              <ul className="proof-list">
                <li>
                  <span className="check">✓</span>
                  Built a rapid prototype for NairobiTalks with World Bank &amp; Nairobi County in 1.5 days — grounded in stakeholder interviews and solving user pain points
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
            </div>
            <div className="hero-image">
              <img src="/images/Naijeria.JPG" alt="Tich - Product & UX Designer" />
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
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

        {/* MID-PAGE CTA */}
        <div className="mid-cta">
          <h3>Ready to find out what&apos;s breaking your product?</h3>
          <p>Let&apos;s talk. Takes 2 minutes.</p>
          <a href="#form" className="cta">Apply Now →</a>
        </div>

        <hr className="divider" />

        <div className="section">
          <div className="section-label">Who this is for</div>
          <h2>This works best if you&apos;re here</h2>
          <ul className="who-list">
            <li>
              <div className="who-icon">✓</div>
              You&apos;ve launched and have active users
            </li>
            <li>
              <div className="who-icon">✓</div>
              Something feels stuck — low return visits, messy onboarding, unclear value
            </li>
            <li>
              <div className="who-icon">✓</div>
              You want fast answers, not a 6-week consulting project
            </li>
            <li>
              <div className="who-icon">✓</div>
              You&apos;re building a SaaS, marketplace, civic platform, or mobile app
            </li>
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

          <form onSubmit={handleSubmit} noValidate>
            <div className="scarcity">
              <span className="scarcity-icon">⏳</span>
              <span>3–5 spots available over the next 2 weeks — don&apos;t wait</span>
            </div>

            {isSuccess && (
              <div style={{ marginBottom: 24, padding: 20, background: "#f0fdf4", borderLeft: "4px solid #2d7a3e", borderRadius: 12, color: "#166534", fontWeight: 700, fontSize: "1.05rem" }}>
                ✓ Got it! I&apos;ll reach out within 24 hours.
              </div>
            )}

            {error && (
              <div style={{ marginBottom: 24, padding: 20, background: "#fef2f2", borderLeft: "4px solid #ef4444", borderRadius: 12, color: "#991b1b", fontWeight: 700, fontSize: "1.05rem" }}>
                ✗ Something went wrong. Please try again.
              </div>
            )}

            <div className="field">
              <label htmlFor="name">Your Name <span className="required">*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                required
                onFocus={() => handleInputFocus('name')}
                className={formData.name ? 'success' : ''}
                aria-describedby="name-hint"
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email Address <span className="required">*</span></label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
                onFocus={() => handleInputFocus('email')}
                className={formData.email ? 'success' : ''}
              />
            </div>
            <div className="field">
              <label htmlFor="company">What&apos;s your product called? <span className="required">*</span></label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="e.g., SaaS tool, marketplace, mobile app"
                required
                onFocus={() => handleInputFocus('company')}
                className={formData.company ? 'success' : ''}
              />
            </div>
            <div className="field">
              <label htmlFor="traction">How many users do you have right now? <span className="required">*</span></label>
              <input
                type="text"
                id="traction"
                name="traction"
                placeholder="e.g., 50 users, 200 signups, early stage"
                required
                onFocus={() => handleInputFocus('traction')}
                className={formData.traction ? 'success' : ''}
              />
            </div>
            <div className="field">
              <label htmlFor="challenge">What feels broken or stuck? <span className="required">*</span></label>
              <textarea
                id="challenge"
                name="challenge"
                rows={4}
                placeholder="e.g., Users sign up but don&apos;t return, unclear onboarding, low engagement"
                required
                onFocus={() => handleInputFocus('challenge')}
                className={formData.challenge ? 'success' : ''}
              />
            </div>

            <button type="submit" className="submit-btn" disabled={isSubmitting} aria-busy={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Apply for a 3–5 Day Sprint →'}
            </button>
            <p className="form-note">Takes 2–3 minutes. No spam. No BS.</p>
          </form>
        </section>
      </div>

      <footer>
        <div className="brand">Tich Labs</div>
        <p>&copy; 2026 Tich Labs. All rights reserved.</p>
        <div className="social">
          <a href="https://www.linkedin.com/in/naijeriatoweett/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <a href="https://x.com/NaijeriaToweett" target="_blank" rel="noopener noreferrer" aria-label="Twitter">X</a>
        </div>
      </footer>
    </div>
  );
}

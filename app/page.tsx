'use client';

import { useState } from 'react';
import styles from './page.module.css';

const today = new Date();
const defaultDay = today.getDate();
const defaultMonth = today.getMonth() + 1;
const defaultYear = today.getFullYear();
const days = Array.from({ length: 31 }, (_, i) => i + 1).filter(d => {
  if (defaultMonth === today.getMonth() + 1 && defaultYear === today.getFullYear()) {
    return d >= defaultDay;
  }
  return true;
});
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const years = [2026, 2027, 2028];

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  const [focusedFields, setFocusedFields] = useState<Record<string, boolean>>({
    name: false,
    email: false,
    company: false,
    traction: false,
    timeline: false,
    budget: false,
    source: false,
    challenge: false
  });

  const handleInputFocus = (field: string) => {
    setFocusedFields(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setIsSuccess(false);

    try {
      const form = e.currentTarget;
      const day = (form.elements.namedItem('day') as HTMLSelectElement).value;
      const month = (form.elements.namedItem('month') as HTMLSelectElement).value;
      const year = (form.elements.namedItem('year') as HTMLSelectElement).value;
      const timelineValue = day && month && year ? `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}` : 'Not specified';

      const data = {
        name: (form.elements.namedItem('name') as HTMLInputElement).value,
        email: (form.elements.namedItem('email') as HTMLInputElement).value,
        company: (form.elements.namedItem('company') as HTMLInputElement).value,
        traction: (form.elements.namedItem('traction') as HTMLInputElement).value,
        timeline: timelineValue,
        budget: (form.elements.namedItem('budget') as HTMLInputElement).value || 'Not specified',
        challenge: (form.elements.namedItem('challenge') as HTMLTextAreaElement).value,
        source: (form.elements.namedItem('source') as HTMLSelectElement).value || 'Direct',
        timestamp: new Date().toLocaleString()
      };

      const url = new URL('https://script.google.com/macros/s/AKfycbxf4xDZ3qvXANn3By246PCj6SudRQumTtJ-lOPqSnzg1r5rIASiIg9MeA_Zi3-aFrEEUw/exec');
      Object.keys(data).forEach(k => url.searchParams.append(k, data[k as keyof typeof data]));

      await fetch(url.toString(), { mode: 'no-cors' });
      setIsSuccess(true);
      setFocusedFields({
        name: false,
        email: false,
        company: false,
        traction: false,
        timeline: false,
        budget: false,
        source: false,
        challenge: false
      });
      setTimeout(() => {
        form.reset();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
      setTimeout(() => setIsSuccess(false), 5000);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      {/* STICKY NAV */}
      <div className={styles['sticky-nav']}>
        <div className={styles.wrap}>
          <div className={styles.logo}>
            <img src="/images/tichlabs.png" alt="Tich Labs" className={styles['brand-logo']} />
          </div>
          <div className={styles['social-links']}>
            <a href="https://www.linkedin.com/in/naijeriatoweett/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              in
            </a>
            <a href="https://x.com/NaijeriaToweett" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              X
            </a>
          </div>
          {isSuccess && (
            <div className={styles['nav-success-msg']}>
              ✓ Thanks! I&apos;ll get in touch soon.
            </div>
          )}
          {!isSuccess && <a href="#form" className={styles['nav-cta']}>Apply Now</a>}
        </div>
      </div>

      {/* HERO */}
      <div className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles['hero-content']}>
            <div className={styles['hero-text']}>
              <div className={styles.pill}>Open for 3–5 products · Next 2 weeks only</div>
              <h1 className={styles['hero-title']}>
                You built it. Users sign up.{' '}
                <span className={styles.highlight}>Then nothing.</span>
                <span className={styles.action}>Let&apos;s fix that.</span>
              </h1>
              <p className={styles.sub}>
                I help early-stage founders figure out exactly where users drop off — and ship the fixes together in 3–5 days. Not a report. Real changes, real fast.
              </p>

              <ul className={styles['proof-list']}>
                <li>
                  <span className={styles.check}>✓</span>
                  Built a rapid prototype for NairobiTalks with World Bank &amp; Nairobi County in 1.5 days — grounded in stakeholder interviews and solving user pain points
                </li>
                <li>
                  <span className={styles.check}>✓</span>
                  Product and UX lead at Njiapanda and AskRafikey — responsible for design, decisions, and direction across web and mobile
                </li>
                <li>
                  <span className={styles.check}>✓</span>
                  I work with early-stage products post-launch, where the gap between &ldquo;live&rdquo; and &ldquo;working&rdquo; is still wide open
                </li>
              </ul>

              <a href="#form" className={styles.cta}>Start your sprint →</a>
              <span className={styles['cta-note']}>Typical investment: $250–$400 · Limited to 3–5 products this fortnight</span>
            </div>
            <div className={styles['hero-image']}>
              <img src="/images/Naijeria.JPG" alt="Tich - Product & Devlopment Lead" />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.wrap}>
        {/* WHAT YOU GET */}
        <div className={styles.section}>
          <div className={styles['section-label']}>What you get</div>
          <h2>In 3–5 days, we ship this together</h2>
          <ol className={styles.steps}>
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
        <div className={styles['mid-cta']}>
          <h3>Ready to find out what&apos;s breaking your product?</h3>
          <p>Let&apos;s talk. Takes 2 minutes.</p>
          <a href="#form" className={styles.cta}>Apply Now →</a>
        </div>

        <hr className={styles.divider} />

        {/* WHO THIS IS FOR */}
        <div className={styles.section}>
          <div className={styles['section-label']}>Who this is for</div>
          <h2>This works best if you&apos;re here</h2>
          <ul className={styles['who-list']}>
            <li>
              <div className={styles['who-icon']}>✓</div>
              You&apos;ve launched and have active users
            </li>
            <li>
              <div className={styles['who-icon']}>✓</div>
              Something feels stuck — low return visits, messy onboarding, unclear value
            </li>
            <li>
              <div className={styles['who-icon']}>✓</div>
              You want fast answers, not a 6-week consulting project
            </li>
            <li>
              <div className={styles['who-icon']}>✓</div>
              You&apos;re building a SaaS, marketplace, civic platform, or mobile app
            </li>
          </ul>
        </div>

        <hr className={styles.divider} />

        {/* TRACK RECORD */}
        <div className={styles.section}>
          <div className={styles['section-label']}>Track record</div>
          <h2>Where I&apos;ve done this before</h2>
          <div className={styles['proof-cards']}>
            <div className={styles['proof-card']}>
              <div className={styles['case-study-header']}>
                <span className={styles['case-study-label']}>Case Study</span>
                <a href="https://mamatechafrica.github.io/NairobiTalks-NCG/" target="_blank" rel="noopener noreferrer" className={styles['case-pill']}>NairobiTalks →</a>
              </div>
              <div className={styles.metric}>1.5 days</div>
              <div className={styles.desc}>Built from stakeholder validation, designed for low-literacy and low-bandwidth users</div>
            </div>
            <div className={styles['proof-card']}>
              <div className={styles['case-study-header']}>
                <span className={styles['case-study-label']}>Case Studies</span>
                <div className={styles['case-pills']}>
                  <a href="https://tich-labs.github.io/njiapanda-case-study/" target="_blank" rel="noopener noreferrer" className={styles['case-pill']}>Njiapanda</a>
                  <a href="https://rafikey-portfolio.lovable.app/" target="_blank" rel="noopener noreferrer" className={styles['case-pill']}>AskRafikey</a>
                </div>
              </div>
              <div className={styles.metric}>2 products</div>
              <div className={styles.desc}>Product and UX lead — design, decisions, and direction across web and mobile</div>
            </div>
          </div>
          <div className={styles.quote}>
            <p>&ldquo;Most early-stage products don&apos;t fail because they&apos;re broken. They fail because users don&apos;t understand the value — or get stuck along the way.&rdquo;</p>
            <div className={styles.attr}>— What I see over and over</div>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* FORM */}
        <section id="form" className={styles['form-section']}>
          <div className={styles['form-header']}>
            <h2>Let&apos;s fix what&apos;s blocking your product.</h2>
            <p>Tell me where users are struggling. I&apos;ll help you diagnose and fix it in 3–5 days.</p>
            <p className={styles.price}>Typical sprint range: $250–$400 depending on scope</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className={styles['form-container']}>
            <div className={styles.scarcity}>
              <span className={styles['scarcity-icon']}>⏳</span>
              <span>3–5 spots available over the next 2 weeks — don&apos;t wait</span>
            </div>

            {error && (
              <div className={styles['error-msg']}>
                ✗ Something went wrong. Please try again.
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="name">Your Name <span className={styles.required}>*</span></label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="John Doe"
                required
                onFocus={() => handleInputFocus('name')}
                className={focusedFields.name ? styles['input-success'] : ''}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email Address <span className={styles.required}>*</span></label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="john@example.com"
                required
                onFocus={() => handleInputFocus('email')}
                className={focusedFields.email ? styles['input-success'] : ''}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="company">What&apos;s your product called? <span className={styles.required}>*</span></label>
              <input
                type="text"
                id="company"
                name="company"
                placeholder="e.g., SaaS tool, marketplace, mobile app"
                required
                onFocus={() => handleInputFocus('company')}
                className={focusedFields.company ? styles['input-success'] : ''}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="traction">How many users do you have right now? <span className={styles.required}>*</span></label>
              <input
                type="text"
                id="traction"
                name="traction"
                placeholder="e.g., 50 users, 200 signups, early stage"
                required
                onFocus={() => handleInputFocus('traction')}
                className={focusedFields.traction ? styles['input-success'] : ''}
              />
            </div>
            <div className={styles.field}>
              <label>When do you want to start?</label>
              <div className={styles['date-select-group']}>
                <select 
                  name="day" 
                  className={styles['date-select']}
                  defaultValue={defaultDay.toString()}
                  onFocus={() => handleInputFocus('timeline')}
                >
                  <option value="">Day</option>
                  {days.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
                <select 
                  name="month" 
                  className={styles['date-select']}
                  defaultValue={defaultMonth.toString()}
                  onFocus={() => handleInputFocus('timeline')}
                >
                  <option value="">Month</option>
                  {months.map((m, i) => (
                    <option key={m} value={i+1}>{m}</option>
                  ))}
                </select>
                <select 
                  name="year" 
                  className={styles['date-select']}
                  defaultValue={defaultYear.toString()}
                  onFocus={() => handleInputFocus('timeline')}
                >
                  <option value="">Year</option>
                  {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className={styles.field}>
              <label htmlFor="budget">Estimated Budget</label>
              <input
                type="text"
                id="budget"
                name="budget"
                placeholder="e.g., $250-400"
                onFocus={() => handleInputFocus('budget')}
                className={focusedFields.budget ? styles['input-success'] : ''}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="source">How did you find me?</label>
              <select
                id="source"
                name="source"
                onFocus={() => handleInputFocus('source')}
                className={focusedFields.source ? styles['input-success'] : ''}
              >
                <option value="Direct message">Direct message</option>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Twitter/X">Twitter/X</option>
                <option value="Google search">Google search</option>
                <option value="Referral">Referral</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className={styles.field}>
              <label htmlFor="challenge">What feels broken or stuck? <span className={styles.required}>*</span></label>
              <textarea
                id="challenge"
                name="challenge"
                rows={4}
                placeholder="e.g., Users sign up but don&apos;t return, unclear onboarding, low engagement"
                required
                onFocus={() => handleInputFocus('challenge')}
                className={focusedFields.challenge ? styles['input-success'] : ''}
              />
            </div>

            <button type="submit" className={styles['submit-btn']} disabled={isSubmitting} aria-busy={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Apply for a 3–5 Day Sprint →'}
            </button>
            <p className={styles['form-note']}>Takes 2–3 minutes. No spam. No BS.</p>
          </form>
        </section>
      </div>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles['footer-brand']}>Tich Labs</div>
        <p>&copy; 2026 Tich Labs. All rights reserved.</p>
        <div className={styles.social}>
          <a href="https://www.linkedin.com/in/naijeriatoweett/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
          <a href="https://x.com/NaijeriaToweett" target="_blank" rel="noopener noreferrer" aria-label="Twitter">X</a>
        </div>
      </footer>
    </div>
  );
}

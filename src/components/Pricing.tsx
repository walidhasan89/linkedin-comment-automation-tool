import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CHROME_EXT_URL = 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig';

const faqs = [
  {
    q: 'Can I really use ReplyChief for free?',
    a: 'Absolutely. Our free plan gives you 10 AI-generated comments per day — more than enough to build a consistent engagement habit. No tricks, no hidden fees, no credit card required.',
  },
  {
    q: 'What happens if I exceed my daily free limit?',
    a: "You'll be prompted to upgrade to Pro for unlimited comments. Your existing comments won't be affected, and you can continue the next day on the free plan.",
  },
  {
    q: 'Is there an annual billing discount?',
    a: 'Yes! Pay annually on the Pro plan and get it for $59/year — saving 18% compared to the monthly price.',
  },
  {
    q: 'Do you offer a money-back guarantee?',
    a: "Yes — all paid plans come with a 30-day money-back guarantee. If ReplyChief doesn't transform your LinkedIn engagement, we'll refund you in full. No questions asked.",
  },
];

const CheckIcon = () => (
  <svg className="w-4 h-4 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const GreenCheck = () => (
  <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

export default function Pricing() {
  const ref = useScrollAnimation();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            💰 Transparent pricing
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Simple, Transparent
            <span className="text-gradient"> Pricing</span>
          </h2>
          <p className="fade-up delay-200 text-lg text-slate-400 max-w-2xl mx-auto mb-8">
            Choose the plan that fits your needs. Upgrade or cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="fade-up delay-300 inline-flex items-center gap-1 glass rounded-full p-1.5">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                billing === 'monthly'
                  ? 'btn-brand text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                billing === 'yearly'
                  ? 'btn-brand text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full font-bold border border-green-500/30">
                Save 18%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid — stable keys so cards never unmount on toggle */}
        <div className="grid md:grid-cols-3 gap-6 mb-10 items-stretch">

          {/* ── FREE ── */}
          <div className="fade-up delay-100 relative glass-card rounded-2xl p-8 flex flex-col">
            <div className="mb-6">
              <h3 className="text-white font-bold text-xl mb-1">Free</h3>
              <p className="text-slate-500 text-sm mb-4">Perfect for trying out</p>
              <div className="flex items-end gap-1.5">
                <span className="text-4xl font-black text-white">$0</span>
                <span className="text-slate-400 text-sm mb-1.5">forever</span>
              </div>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {['10 comments/day', '5 basic tones', '1 device', 'Basic support'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={CHROME_EXT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 px-6 rounded-full font-semibold text-sm transition-all duration-300 glass border border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
            >
              Current Plan
            </a>
          </div>

          {/* ── PRO ── */}
          <div className="fade-up delay-200 relative glass-card rounded-2xl p-8 flex flex-col pricing-popular border-blue-500/40 scale-[1.02]">
            {/* Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap btn-brand text-white">
              Most Popular
            </div>

            <div className="mb-6">
              <h3 className="text-white font-bold text-xl mb-1">
                {billing === 'monthly' ? 'Pro Monthly' : 'Pro Yearly'}
              </h3>
              <p className="text-slate-500 text-sm mb-4">For active professionals</p>
              <div className="flex items-end gap-1.5">
                <span className="text-4xl font-black text-white">
                  {billing === 'monthly' ? '$5.99' : '$4.92'}
                </span>
                <span className="text-slate-400 text-sm mb-1.5">/month</span>
              </div>
              {billing === 'yearly' && (
                <p className="text-green-400 text-xs mt-1 font-medium">Billed $59/year</p>
              )}
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {['Unlimited comments', 'All 8 tones', '2 devices', 'Priority support', 'Advanced personalization'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={CHROME_EXT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 px-6 rounded-full font-semibold text-sm transition-all duration-300 btn-brand text-white shadow-lg"
            >
              {billing === 'monthly' ? 'Get Monthly' : 'Get Yearly'}
            </a>
          </div>

          {/* ── LIFETIME ── */}
          <div className="fade-up delay-300 relative glass-card rounded-2xl p-8 flex flex-col">
            {/* Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold whitespace-nowrap bg-amber-500/20 text-amber-400 border border-amber-500/30">
              🔥 Best Value
            </div>

            <div className="mb-6">
              <h3 className="text-white font-bold text-xl mb-1">Lifetime</h3>
              <p className="text-slate-500 text-sm mb-4">Pay once, use forever</p>
              <div className="flex items-end gap-1.5">
                <span className="text-4xl font-black text-white">$149</span>
                <span className="text-slate-400 text-sm mb-1.5">one-time</span>
              </div>
              <p className="text-amber-400 text-xs mt-1 font-medium">⚡ First 100 slots — then $299</p>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {['Unlimited forever', 'All future updates', '5 devices', 'Lifetime support', 'All future features', 'VIP access'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-slate-300">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={CHROME_EXT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 px-6 rounded-full font-semibold text-sm transition-all duration-300 border border-blue-500/50 text-blue-400 hover:bg-blue-500/10 hover:border-blue-400"
            >
              Get Lifetime
            </a>
          </div>
        </div>

        {/* Trust badges */}
        <div className="fade-up delay-400 flex flex-wrap items-center justify-center gap-6 text-slate-400 text-sm mb-12">
          <span className="flex items-center gap-2"><GreenCheck />30-day money-back guarantee</span>
          <span className="flex items-center gap-2"><GreenCheck />Cancel anytime</span>
          <span className="flex items-center gap-2"><GreenCheck />Secure payment via Stripe</span>
        </div>

        {/* FAQ */}
        <div>
          <h3 className="fade-up text-center text-xl font-bold text-white mb-8">Pricing FAQ</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {faqs.map((faq, i) => (
              <div key={faq.q} className={`fade-up delay-${(i % 2 + 1) * 100} glass-card rounded-xl p-6`}>
                <h4 className="text-white font-semibold text-sm mb-3">❓ {faq.q}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

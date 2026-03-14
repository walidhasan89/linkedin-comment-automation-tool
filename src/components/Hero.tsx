import { useEffect, useRef } from 'react';

const CHROME_EXT_URL = 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const els = el.querySelectorAll('.fade-up, .fade-in');
    setTimeout(() => {
      els.forEach((e) => e.classList.add('visible'));
    }, 100);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16" ref={ref}>
      {/* Background orbs */}
      <div className="hero-orb-1" />
      <div className="hero-orb-2" />
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="fade-up delay-100 inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-8">
          🚀 Just Launched — AI-Powered LinkedIn Comments
        </div>

        {/* H1 */}
        <h1 className="fade-up delay-200 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-6">
          Generate{' '}
          <span className="text-gradient">AI-Powered</span>
          <br />
          LinkedIn Comments
          <br />
          <span className="shimmer-text">in One Click</span>
        </h1>

        {/* Subtext */}
        <p className="fade-up delay-300 text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Stop staring at blank comment boxes. ReplyChief is the AI LinkedIn comment generator that crafts thoughtful, context-aware replies for any LinkedIn post — instantly. Whether you're networking, building your personal brand, or generating leads, ReplyChief helps you engage faster, smarter, and more authentically than ever before.
        </p>

        {/* CTA Buttons */}
        <div className="fade-up delay-400 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href={CHROME_EXT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand pulse-glow inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white shadow-2xl"
          >
            <span className="flex items-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/>
                <path d="M12 8v8M8 12h8"/>
              </svg>
              Install Free Chrome Extension
            </span>
          </a>
          <span className="text-slate-500 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
            </svg>
            No credit card required
          </span>
        </div>

        {/* Social proof */}
        <div className="fade-in delay-500 flex flex-wrap items-center justify-center gap-6 text-slate-500 text-sm">
          {[
            { icon: '⚡', text: 'Under 2 seconds' },
            { icon: '🔒', text: 'Privacy-first' },
            { icon: '🌍', text: '8+ languages' },
            { icon: '⭐', text: '4.9/5 rating' },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>

        {/* Mock Extension Preview */}
        <div className="fade-up delay-600 mt-16 relative max-w-2xl mx-auto">
          <div className="gradient-border glass-card rounded-2xl p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">JD</div>
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-white font-semibold text-sm">John Doe</span>
                  <span className="text-slate-500 text-xs">• 2nd</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Just closed our Series A! 🚀 The journey from 0 to $10M ARR taught me that hiring the right team beats every other decision. Culture eats strategy for breakfast...
                </p>
              </div>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0">
                  <img src="https://replychief.com/asset/logo.png" alt="ReplyChief" className="w-full h-full object-contain" />
                </div>
                <span className="text-blue-400 text-xs font-semibold">ReplyChief – AI Comment Generated</span>
                <span className="ml-auto text-slate-500 text-xs bg-white/5 px-2 py-0.5 rounded-full">1.2s</span>
              </div>
              <div className="glass rounded-xl p-3 text-sm text-slate-200 text-left leading-relaxed border border-blue-500/20">
                Congratulations on the Series A! Your point about team being the ultimate competitive advantage really resonates — I've seen so many well-funded startups stumble because they prioritized speed over culture fit. Curious, how did you approach maintaining that culture intentionally as the team scaled past 20 people?
              </div>
              <div className="flex gap-2 mt-3">
                {['Insightful', 'Supportive', 'Questioning'].map((tone, i) => (
                  <button key={tone} className={`text-xs px-3 py-1 rounded-full border transition-all ${i === 2 ? 'border-blue-500 bg-blue-500/20 text-blue-300' : 'border-white/10 text-slate-500 hover:border-white/20'}`}>
                    {tone}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {/* Glow underneath */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-blue-600/20 blur-2xl rounded-full" />
        </div>
      </div>
    </section>
  );
}

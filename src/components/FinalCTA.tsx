import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CHROME_EXT_URL = 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig';

const benefits = [
  'Comment on 10x more posts every day',
  'Sound thoughtful, authentic, and professional — every time',
  'Drive more profile views, connections, and leads',
  'Build your personal brand on autopilot',
  'Save hours every week on LinkedIn engagement',
];

export default function FinalCTA() {
  const ref = useScrollAnimation();

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-slate-900/50 to-blue-950/20 pointer-events-none" />
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(59,130,246,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(29,78,216,0.4) 0%, transparent 50%)`,
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-8">
          🎉 Join 10,000+ professionals
        </div>

        <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
          Get Started –
          <br />
          <span className="text-gradient">Install ReplyChief Free</span>
        </h2>

        <p className="fade-up delay-200 text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          You're one click away from transforming your LinkedIn engagement. No more blank comment boxes. No more spending 30 minutes crafting a single reply.
          {' '}Not ready to commit? Start with our{' '}
          <a href="https://replychief.com/free-linkedin-comment-generator" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
            free LinkedIn comment generator
          </a>{' '}
          — no credit card required.
        </p>

        {/* Benefits */}
        <div className="fade-up delay-300 grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto mb-12 text-left">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-start gap-3 text-sm text-slate-300">
              <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              {benefit}
            </div>
          ))}
        </div>

        {/* Main CTA */}
        <div className="fade-up delay-400 flex flex-col items-center gap-4">
          <a
            href={CHROME_EXT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-brand pulse-glow inline-flex items-center gap-3 px-10 py-5 rounded-full text-lg font-bold text-white shadow-2xl"
          >
            <span className="flex items-center gap-3">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Get ReplyChief Free — Start Commenting Smarter Today
            </span>
          </a>
          <p className="text-slate-500 text-sm">
            Works with Chrome, Edge, Brave, Arc & Opera • LinkedIn account required • Setup in 60 seconds
          </p>
          <p className="text-slate-600 text-xs mt-3">
            Also explore:{' '}
            <a href="https://replychief.com/linkedin-personal-branding-ai-tool" className="text-blue-500 hover:text-blue-400 underline underline-offset-2 transition-colors">
              LinkedIn personal branding AI tool
            </a>
            {' '}·{' '}
            <a href="https://replychief.com/ai-linkedin-comment-generator" className="text-blue-500 hover:text-blue-400 underline underline-offset-2 transition-colors">
              AI LinkedIn comment generator
            </a>
            {' '}·{' '}
            <a href="https://replychief.com/linkedin-comment-generator-for-founders" className="text-blue-500 hover:text-blue-400 underline underline-offset-2 transition-colors">
              LinkedIn comment generator for founders
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

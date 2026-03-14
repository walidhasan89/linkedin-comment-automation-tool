import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CHROME_EXT_URL = 'https://chromewebstore.google.com/detail/replychief-linkedin-ai-co/fmigngdcmjgeojnnocphdnkdlkfeiiig';

const steps = [
  {
    step: '01',
    title: 'Install the Chrome Extension',
    desc: 'Head to the Chrome Web Store and install ReplyChief in one click. Lightweight, secure, and zero setup required. Everything happens right inside LinkedIn. Installation takes less than 10 seconds. No credit card required.',
    cta: true,
    extLink: { href: 'https://replychief.com/linkedin-engagement-chrome-extension', text: 'LinkedIn engagement Chrome extension' },
    icon: (
      <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Browse Your LinkedIn Feed',
    desc: 'Use LinkedIn exactly as you normally would. ReplyChief works quietly in the background — a small icon appears near every comment box, ready when you are. No interruptions, no pop-ups.',
    icon: (
      <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Click to Generate Smart Comments',
    desc: 'Click the ReplyChief icon on any post. In under 2 seconds, our AI reads the full content — including images and carousels — and generates multiple thoughtful comments with different tones. Pick one, edit if you like, and post.',
    link: { href: 'https://replychief.com/linkedin-ai-reply-suggestions', text: 'LinkedIn AI reply suggestions' },
    icon: (
      <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
  },
];

const tones = [
  { name: 'Supportive', color: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/20', desc: 'Congratulate or validate' },
  { name: 'Insightful', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/20', desc: 'Add expertise or perspective' },
  { name: 'Curious', color: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20', desc: 'Spark deeper conversation' },
  { name: 'Professional', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', desc: 'Short & impactful replies' },
];

export default function HowItWorks() {
  const ref = useScrollAnimation();

  return (
    <section id="how-it-works" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            ⚡ Setup in 60 seconds
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            How ReplyChief's
            <br />
            <span className="text-gradient">AI Comment Generator Works</span>
          </h2>
          <p className="fade-up delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            No complicated setup. No learning curve. Just install, browse, and click.
            {' '}Want full details on automation capabilities? See our{' '}
            <a href="https://replychief.com/linkedin-comment-automation-tool" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
              LinkedIn comment automation tool
            </a>{' '}page.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-8 mb-16">
          {steps.map((step, i) => (
            <div key={step.step} className={`fade-up delay-${(i + 1) * 100} glass-card rounded-2xl p-8`}>
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex items-center gap-4 md:flex-col md:items-center md:min-w-[80px]">
                  <div className="step-number text-white">{step.step}</div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    {step.icon}
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                  </div>
                  <p className="text-slate-400 leading-relaxed mb-2">{step.desc}</p>
                  {'extLink' in step && (step as any).extLink && (
                    <p className="text-slate-400 text-sm mb-4">
                      It's the fastest{' '}
                      <a href={(step as any).extLink.href} className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                        {(step as any).extLink.text}
                      </a>{' '}
                      on the market.
                    </p>
                  )}
                  {'link' in step && step.link && (
                    <p className="text-slate-400 text-sm mb-4">
                      Explore all available{' '}
                      <a href={(step as any).link.href} className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                        {(step as any).link.text}
                      </a>{' '}
                      to find the tone that fits your style.
                    </p>
                  )}
                  {step.cta && (
                    <a
                      href={CHROME_EXT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-brand inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
                    >
                      <span>Add ReplyChief to Chrome – It's Free</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tone options */}
        <div className="fade-up">
          <h3 className="text-center text-xl font-bold text-white mb-8">Choose Your Comment Tone</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tones.map((tone) => (
              <div key={tone.name} className={`glass-card rounded-xl p-5 text-center border ${tone.border}`}>
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${tone.bg} mb-3`}>
                  <span className={`text-lg font-bold ${tone.color}`}>T</span>
                </div>
                <div className={`font-semibold text-sm ${tone.color} mb-1`}>{tone.name}</div>
                <div className="text-slate-500 text-xs">{tone.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Time comparison */}
        <div className="fade-up delay-200 mt-12 glass rounded-2xl p-8 text-center border border-blue-500/20">
          <p className="text-slate-300 text-lg mb-4">What used to take <span className="text-red-400 font-bold">3-5 minutes</span> per comment</p>
          <div className="text-5xl font-black text-gradient mb-4">Now takes 5 seconds.</div>
          <p className="text-slate-400">Imagine engaging with <span className="text-white font-semibold">50 posts a day</span> instead of 5. That's the power of ReplyChief.</p>
        </div>
      </div>
    </section>
  );
}

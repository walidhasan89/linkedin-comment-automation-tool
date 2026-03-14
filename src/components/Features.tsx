import { useScrollAnimation } from '../hooks/useScrollAnimation';

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: 'Context-Aware AI',
    subtitle: 'Deep content comprehension',
    desc: 'Our AI reads and comprehends the entire post — including images, carousels, embedded articles, and the full comment thread. Every generated comment is specific, relevant, and on-topic. Learn more about how we work as a full',
    descLink: { href: 'https://replychief.com/ai-writing-assistant-for-linkedin', text: 'AI writing assistant for LinkedIn' },
    points: ['Full post text analysis', 'Image & carousel vision AI', 'Comment thread context', 'Poster profile & industry'],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
    title: 'Customizable Tone & Length',
    subtitle: 'Your voice, amplified',
    desc: 'Fine-tune exactly how your AI-generated comments sound. 6+ tone options, multiple length settings, and advanced personalization so every comment sounds like you — just faster. Explore all',
    descLink: { href: 'https://replychief.com/linkedin-ai-reply-suggestions', text: 'LinkedIn AI reply suggestions' },
    points: ['6+ tone options', 'Short / Medium / Long length', 'Industry-specific terminology', 'Custom prompt instructions'],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    title: 'Human-Sounding Replies',
    subtitle: 'Zero AI slop — guaranteed',
    desc: 'ReplyChief was built specifically to eliminate the cliché, robotic, and hollow AI-generated content that\'s killing credibility on LinkedIn. Every comment feels authentic. See how it powers',
    descLink: { href: 'https://replychief.com/linkedin-personal-branding-ai-tool', text: 'LinkedIn personal branding AI' },
    points: ['Anti-pattern detection', 'Natural language variation', 'Originality engine', 'Human-in-the-loop design'],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: 'Lightning Fast',
    subtitle: 'Under 2 seconds',
    desc: 'ReplyChief generates fully contextual, high-quality comments in under 2 seconds — faster than any competitor. Because when you\'re engaging with 50 posts a day, speed matters.',
    points: ['<2 second generation', 'Priority AI processing (Pro)', 'Instant multiple options', 'No tab switching needed'],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: 'Privacy-First',
    subtitle: 'Your data stays yours',
    desc: 'We never store your LinkedIn data, comments, or browsing activity. All AI processing happens in real-time and is not retained. Enterprise-grade privacy, always.',
    points: ['No data storage', 'Real-time processing only', 'No browsing history retained', 'Full privacy policy available'],
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
      </svg>
    ),
    title: '8+ Languages',
    subtitle: 'Global engagement',
    desc: 'ReplyChief supports English, Spanish, French, German, Portuguese, Dutch, Italian, and Hindi — with more languages being added regularly.',
    points: ['English, Spanish, French', 'German, Portuguese, Dutch', 'Italian, Hindi', 'More languages coming soon'],
  },
];

export default function Features() {
  const ref = useScrollAnimation();

  return (
    <section id="features" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            🚀 Purpose-built for LinkedIn
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            Key Features of
            <span className="text-gradient"> ReplyChief</span>
          </h2>
          <p className="fade-up delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            Every feature has been designed to help you comment faster, sound better, and grow your LinkedIn presence without burning out.
            {' '}Also explore our dedicated{' '}
            <a href="https://replychief.com/linkedin-comment-automation-tool" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
              LinkedIn comment automation tool
            </a>.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`fade-up delay-${(i % 3 + 1) * 100} glass-card rounded-2xl p-6`}
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-5">
                {feature.icon}
              </div>
              <h3 className="text-white font-bold text-lg mb-1">{feature.title}</h3>
              <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">{feature.subtitle}</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {feature.desc}
                {'descLink' in feature && (feature as any).descLink && (
                  <>
                    {' '}
                    <a href={(feature as any).descLink.href} className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                      {(feature as any).descLink.text}
                    </a>
                    .
                  </>
                )}
              </p>
              <ul className="space-y-2">
                {feature.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-xs text-slate-300">
                    <svg className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

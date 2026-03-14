import { useScrollAnimation } from '../hooks/useScrollAnimation';

const stats = [
  { value: '4x', label: 'More impressions', desc: 'Posts with more comments get up to 4x more impressions than posts with only likes.' },
  { value: '60min', label: 'Golden window', desc: 'Early comments within the first 60 minutes receive the most visibility and engagement.' },
  { value: '3-7x', label: 'More profile views', desc: 'Thoughtful comments generate 3-7x more profile views than publishing posts alone.' },
  { value: '40%', label: 'More inbound leads', desc: 'Sales professionals who comment regularly report a 40% increase in inbound leads.' },
];

export default function WhyMatters() {
  const ref = useScrollAnimation();

  return (
    <section id="why-matters" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            📈 LinkedIn in 2026
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            Why LinkedIn Comments Matter
            <br />
            <span className="text-gradient">More Than Ever in 2026</span>
          </h2>
          <p className="fade-up delay-200 text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
            LinkedIn isn't just a place to post anymore. It's a conversation platform. The professionals who show up in the comments are the ones winning attention, building relationships, and driving real business results.
            {' '}See how ReplyChief compares in our{' '}
            <a href="https://replychief.com/best-linkedin-engagement-tools-2026" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
              best LinkedIn engagement tools 2026
            </a>{' '}roundup.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <div key={stat.value} className={`fade-up delay-${(i + 1) * 100} glass-card rounded-2xl p-6 text-center`}>
              <div className="text-4xl font-black text-gradient mb-2">{stat.value}</div>
              <div className="text-white font-semibold text-sm mb-2">{stat.label}</div>
              <div className="text-slate-500 text-xs leading-relaxed">{stat.desc}</div>
            </div>
          ))}
        </div>

        {/* Two column content */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="slide-left glass-card rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">The Algorithm Rewards Engagement</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              LinkedIn's algorithm in 2026 has made one thing crystal clear: engagement is king. Commenting on posts isn't just polite — it's strategic. LinkedIn actively prioritizes content that sparks conversation.
              {' '}Our{' '}
              <a href="https://replychief.com/linkedin-engagement-chrome-extension" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                LinkedIn engagement Chrome extension
              </a>{' '}
              makes staying consistent effortless.
            </p>
            <ul className="space-y-3">
              {[
                'Posts with comments get up to 4x more impressions',
                'Your profile appears in front of the creator\'s entire audience',
                'Early comments (first 60 min) get maximum visibility',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                  <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="slide-right delay-200 glass-card rounded-2xl p-8">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Comments Drive Profile Views & Leads</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Every LinkedIn comment is a micro-advertisement for your personal brand. Your name, photo, and headline are displayed to everyone who reads that thread.
              {' '}Try our{' '}
              <a href="https://replychief.com/free-linkedin-comment-generator" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                free LinkedIn comment generator
              </a>{' '}
              and start driving real profile views today.
            </p>
            <ul className="space-y-3">
              {[
                'Comments generate 3-7x more profile views than posts alone',
                '40% increase in inbound leads for consistent commenters',
                'One viral comment can drive hundreds of profile visits in 24 hours',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                  <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

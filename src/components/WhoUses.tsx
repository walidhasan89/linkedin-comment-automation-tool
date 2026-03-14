import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const users = [
  {
    id: 'founders',
    label: 'Founders',
    icon: '🚀',
    title: 'Founders & Entrepreneurs',
    desc: 'As a founder, your time is your most valuable asset. You know LinkedIn is a goldmine for visibility, partnerships, and investor attention — but spending an hour a day commenting on posts isn\'t realistic when you\'re building a company.',
    tagline: 'Maintain a strong LinkedIn presence in minutes, not hours.',
    internalLink: { href: 'https://replychief.com/linkedin-comment-generator-for-founders', text: 'LinkedIn comment generator for founders' },
    useCases: [
      'Engage with investor and VC posts to stay visible in funding circles',
      'Comment on industry thought leaders\' content to build strategic relationships',
      'Respond to mentions and tags quickly with substantive replies',
      'Build personal brand authority without hiring a social media manager',
    ],
    testimonial: {
      quote: 'I went from commenting on 3-4 posts a day to 30+. My profile views tripled in two weeks, and I\'ve had three investors reach out directly from LinkedIn comments.',
      name: 'Sarah M.',
      role: 'SaaS Founder',
    },
  },
  {
    id: 'sales',
    label: 'Sales Teams',
    icon: '💼',
    title: 'Sales Professionals',
    desc: 'For sales teams, LinkedIn comments are the ultimate warm-up strategy. Before you send that cold DM or connection request, showing up in your prospect\'s comment section builds familiarity, trust, and credibility.',
    tagline: 'The secret weapon top sales professionals use to warm up leads at scale.',
    internalLink: { href: 'https://replychief.com/linkedin-commenting-tool-for-sales', text: 'LinkedIn commenting tool for sales' },
    useCases: [
      'Comment on prospects\' posts before sending outreach — increasing acceptance rates by up to 60%',
      'Engage with target account decision-makers to build top-of-mind awareness',
      'Scale social selling without spending hours manually writing comments',
      'Stand out in crowded feeds with comments that demonstrate genuine expertise',
    ],
    testimonial: {
      quote: 'ReplyChief changed my entire social selling workflow. I engage with every prospect\'s content before I ever send a message. My response rate has skyrocketed.',
      name: 'James K.',
      role: 'Account Executive',
    },
  },
  {
    id: 'marketing',
    label: 'Marketing Teams',
    icon: '📣',
    title: 'Marketing Teams',
    desc: 'Marketing teams managing multiple LinkedIn profiles, brand pages, and executive accounts know the engagement grind better than anyone. ReplyChief helps marketing teams scale engagement across multiple accounts without sacrificing quality.',
    tagline: 'Scale engagement across multiple accounts without sacrificing quality.',
    internalLink: { href: 'https://replychief.com/best-linkedin-engagement-tools-2026', text: 'best LinkedIn engagement tools for teams in 2026' },
    useCases: [
      'Manage engagement for executive thought leadership programs',
      'Comment on behalf of brand accounts on industry-relevant content',
      'Amplify company content by engaging with shares and reposts',
      'Maintain consistent commenting cadence across the entire team',
    ],
    testimonial: {
      quote: 'We manage LinkedIn presence for 12 executives. Before ReplyChief, that meant 12 people spending 30 minutes a day commenting. Now it takes 5 minutes each. The quality is actually better.',
      name: 'Lisa R.',
      role: 'Head of Content Marketing',
    },
  },
  {
    id: 'creators',
    label: 'Creators',
    icon: '✍️',
    title: 'LinkedIn Creators',
    desc: 'If you\'re building an audience on LinkedIn, you already know: the comment section is where the real community lives. But as your following grows, keeping up with comments becomes overwhelming.',
    tagline: 'Stay engaged and accessible without burning out.',
    internalLink: { href: 'https://replychief.com/linkedin-personal-branding-ai-tool', text: 'LinkedIn personal branding AI tool' },
    useCases: [
      'Reply to every comment on their own posts to boost algorithmic reach',
      'Engage with other creators\' content to build collaborative relationships',
      'Maintain daily commenting consistency even during busy weeks',
      'Test different comment styles and tones to see what resonates',
    ],
    testimonial: {
      quote: 'I post every day on LinkedIn. That means I also need to reply to 50-100 comments AND engage with others. ReplyChief saves me at least an hour daily. My engagement rate has never been higher.',
      name: 'David P.',
      role: 'LinkedIn Top Voice',
    },
  },
];

export default function WhoUses() {
  const [active, setActive] = useState(0);
  const ref = useScrollAnimation();
  const user = users[active];

  return (
    <section id="who-uses" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/60 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            👥 10,000+ users worldwide
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            Who Uses
            <span className="text-gradient"> ReplyChief?</span>
          </h2>
          <p className="fade-up delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            Trusted by professionals across industries who understand that LinkedIn engagement is no longer optional — it's a growth strategy.
          </p>
        </div>

        {/* Tabs */}
        <div className="fade-up delay-300 flex flex-wrap justify-center gap-2 mb-10">
          {users.map((u, i) => (
            <button
              key={u.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                active === i
                  ? 'btn-brand text-white shadow-lg'
                  : 'glass text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>{u.icon}</span>
              {u.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="fade-up delay-400 grid md:grid-cols-2 gap-8">
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-3">{user.title}</h3>
            <p className="text-blue-400 font-medium text-sm mb-2">{user.tagline}</p>
            {'internalLink' in user && (user as any).internalLink && (
              <p className="text-slate-500 text-xs mb-4">
                See dedicated page:{' '}
                <a href={(user as any).internalLink.href} className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
                  {(user as any).internalLink.text}
                </a>
              </p>
            )}
            <p className="text-slate-400 leading-relaxed mb-6">{user.desc}</p>
            <h4 className="text-white font-semibold text-sm mb-3">How they use ReplyChief:</h4>
            <ul className="space-y-3">
              {user.useCases.map((uc) => (
                <li key={uc} className="flex items-start gap-3 text-sm text-slate-300">
                  <svg className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  {uc}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <div className="gradient-border flex-1 p-8">
              <div className="flex items-start gap-3 mb-4">
                <svg className="w-8 h-8 text-blue-400/60 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p className="text-slate-200 text-lg leading-relaxed italic">"{user.testimonial.quote}"</p>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-sm">
                  {user.testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{user.testimonial.name}</div>
                  <div className="text-slate-500 text-xs">{user.testimonial.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                </div>
              </div>
            </div>

            {/* Mini stat */}
            <div className="glass-card rounded-2xl p-6 text-center border border-blue-500/20">
              <div className="text-4xl font-black text-gradient mb-2">10,000+</div>
              <div className="text-white font-semibold mb-1">LinkedIn Professionals</div>
              <div className="text-slate-500 text-sm">Founders, sales teams, marketers & creators</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

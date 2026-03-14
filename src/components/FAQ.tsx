import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: "Is ReplyChief safe to use with LinkedIn?",
    a: "Yes. ReplyChief operates as a Chrome extension overlay and does not violate LinkedIn's Terms of Service. We don't automate posting — you always click to approve and post every comment yourself.",
  },
  {
    q: "Will people know I'm using AI?",
    a: "No. ReplyChief's comments are specifically designed to sound natural and human. Our anti-AI-slop engine ensures every comment avoids the telltale patterns that flag AI-generated content.",
  },
  {
    q: "Can I edit comments before posting?",
    a: "Always. ReplyChief shows you the generated comment before anything is posted. Edit it, tweak it, or use it as-is — you're always in control.",
  },
  {
    q: 'What languages does ReplyChief support?',
    a: 'ReplyChief currently supports English, Spanish, French, German, Portuguese, Dutch, Italian, and Hindi — with more languages being added regularly.',
  },
  {
    q: 'How is my data handled?',
    a: 'We take privacy seriously. ReplyChief does not store your LinkedIn data, comments, or browsing activity. All AI processing happens in real-time and is not retained.',
  },
  {
    q: 'Does it work with browsers other than Chrome?',
    a: 'Yes! ReplyChief works with Google Chrome and all Chromium-based browsers including Edge, Brave, Arc, and Opera. A LinkedIn account is required.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const ref = useScrollAnimation();

  return (
    <section id="faq" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            ❓ Got questions?
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            Frequently Asked
            <span className="text-gradient"> Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className={`fade-up delay-${(i % 4 + 1) * 100} glass-card rounded-xl overflow-hidden`}
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-white font-semibold text-sm pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-blue-400 flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className="transition-all duration-300 overflow-hidden"
                style={{ maxHeight: open === i ? '200px' : '0' }}
              >
                <div className="px-6 pb-6 text-slate-400 text-sm leading-relaxed">
                  {faq.a}
                  {i === 4 && (
                    <> Read our full{' '}
                      <a href="https://replychief.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Privacy Policy</a>
                      {' '}for details.
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

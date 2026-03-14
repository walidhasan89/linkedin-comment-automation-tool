import { useScrollAnimation } from '../hooks/useScrollAnimation';

const rows = [
  {
    feature: 'Context-Aware AI',
    rc: '✅ Full post + image analysis',
    a: '❌ Keywords only',
    b: '⚠️ Partial',
    c: '❌ Generic templates',
    rcGood: true,
  },
  {
    feature: 'Chrome Extension',
    rc: '✅ Seamless LinkedIn integration',
    a: '✅ Yes',
    b: '❌ Separate app',
    c: '✅ Yes',
    rcGood: true,
  },
  {
    feature: 'Customizable Tone',
    rc: '✅ 6+ tone options + custom prompts',
    a: '⚠️ 2 options',
    b: '❌ No',
    c: '⚠️ 3 options',
    rcGood: true,
  },
  {
    feature: 'Human-Sounding Output',
    rc: '✅ Anti-AI-slop engine',
    a: '❌ Often robotic',
    b: '❌ Generic',
    c: '⚠️ Sometimes',
    rcGood: true,
  },
  {
    feature: 'Image/Carousel Analysis',
    rc: '✅ Vision AI included',
    a: '❌ No',
    b: '❌ No',
    c: '❌ No',
    rcGood: true,
  },
  {
    feature: 'Multiple Comment Options',
    rc: '✅ 3-4 per post',
    a: '❌ 1 only',
    b: '⚠️ 2 options',
    c: '❌ 1 only',
    rcGood: true,
  },
  {
    feature: 'Free Plan',
    rc: '✅ Yes, generous free tier',
    a: '⚠️ Limited trial',
    b: '❌ Paid only',
    c: '✅ Yes',
    rcGood: true,
  },
  {
    feature: 'Speed',
    rc: '✅ Under 2 seconds',
    a: '⚠️ 5-8 seconds',
    b: '⚠️ 3-5 seconds',
    c: '⚠️ 4-6 seconds',
    rcGood: true,
  },
  {
    feature: 'Privacy & Security',
    rc: '✅ No data stored',
    a: '⚠️ Data collected',
    b: '❌ Unclear policy',
    c: '⚠️ Data collected',
    rcGood: true,
  },
];

export default function Compare() {
  const ref = useScrollAnimation();

  return (
    <section id="compare" ref={ref as React.RefObject<HTMLElement>} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="fade-up inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-blue-400 font-medium mb-6">
            🏆 The clear winner
          </div>
          <h2 className="fade-up delay-100 text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            ReplyChief vs.
            <span className="text-gradient"> Other Tools</span>
          </h2>
          <p className="fade-up delay-200 text-lg text-slate-400 max-w-2xl mx-auto">
            Not all AI comment generators are created equal. Here's how ReplyChief stacks up against the{' '}
            <a href="https://replychief.com/best-linkedin-engagement-tools-2026" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
              best LinkedIn engagement tools in 2026
            </a>.
          </p>
        </div>

        <div className="fade-up delay-300 overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead>
              <tr>
                <th className="text-left p-4 text-slate-400 font-semibold text-sm rounded-tl-xl bg-white/5">Feature</th>
                <th className="p-4 text-center rounded-t-xl" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2) 0%, rgba(29,78,216,0.15) 100%)', border: '1px solid rgba(59,130,246,0.3)' }}>
                  <div className="flex flex-col items-center gap-1">
                    <img src="https://replychief.com/asset/logo.png" alt="ReplyChief" className="h-6 w-auto" />
                    <span className="text-blue-300 font-bold text-sm">ReplyChief</span>
                  </div>
                </th>
                <th className="p-4 text-center text-slate-400 font-semibold text-sm bg-white/5">Tool A</th>
                <th className="p-4 text-center text-slate-400 font-semibold text-sm bg-white/5">Tool B</th>
                <th className="p-4 text-center text-slate-400 font-semibold text-sm rounded-tr-xl bg-white/5">Tool C</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={row.feature} className={`border-t border-white/5 ${i % 2 === 0 ? '' : 'bg-white/2'}`}>
                  <td className="p-4 text-slate-300 text-sm font-medium">{row.feature}</td>
                  <td className="p-4 text-center text-sm text-green-300 font-medium" style={{ background: 'rgba(59,130,246,0.06)', borderLeft: '1px solid rgba(59,130,246,0.15)', borderRight: '1px solid rgba(59,130,246,0.15)' }}>
                    {row.rc}
                  </td>
                  <td className="p-4 text-center text-sm text-slate-400">{row.a}</td>
                  <td className="p-4 text-center text-sm text-slate-400">{row.b}</td>
                  <td className="p-4 text-center text-sm text-slate-400">{row.c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="fade-up delay-400 mt-8 glass rounded-2xl p-6 text-center border border-blue-500/20">
          <p className="text-slate-300 leading-relaxed">
            <span className="text-white font-semibold">The bottom line:</span> ReplyChief delivers the most contextually accurate, natural-sounding, and customizable AI comments on the market — and it does it{' '}
            <span className="text-blue-400 font-semibold">faster than anyone else.</span>
            {' '}Want to start for free?{' '}
            <a href="https://replychief.com/free-linkedin-comment-generator" className="text-blue-400 hover:text-blue-300 underline underline-offset-2 transition-colors">
              Try the free LinkedIn comment generator
            </a>{' '}
            — no credit card needed.
          </p>
        </div>
      </div>
    </section>
  );
}

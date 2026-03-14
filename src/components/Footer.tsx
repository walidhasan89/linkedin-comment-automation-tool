const internalLinks = [
  { href: 'https://replychief.com/ai-linkedin-comment-generator', label: 'AI LinkedIn Comment Generator' },
  { href: 'https://replychief.com/linkedin-comment-automation-tool', label: 'LinkedIn Comment Automation Tool' },
  { href: 'https://replychief.com/linkedin-engagement-chrome-extension', label: 'LinkedIn Engagement Chrome Extension' },
  { href: 'https://replychief.com/ai-writing-assistant-for-linkedin', label: 'AI Writing Assistant for LinkedIn' },
  { href: 'https://replychief.com/linkedin-commenting-tool-for-sales', label: 'LinkedIn Commenting Tool for Sales' },
  { href: 'https://replychief.com/linkedin-personal-branding-ai-tool', label: 'LinkedIn Personal Branding AI Tool' },
  { href: 'https://replychief.com/best-linkedin-engagement-tools-2026', label: 'Best LinkedIn Engagement Tools 2026' },
  { href: 'https://replychief.com/linkedin-ai-reply-suggestions', label: 'LinkedIn AI Reply Suggestions' },
  { href: 'https://replychief.com/linkedin-comment-generator-for-founders', label: 'LinkedIn Comment Generator for Founders' },
  { href: 'https://replychief.com/free-linkedin-comment-generator', label: 'Free LinkedIn Comment Generator' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Internal Links Hub */}
        <div className="border-b border-white/5 pb-8 mb-8">
          <p className="text-xs text-slate-600 font-semibold uppercase tracking-widest mb-4">Explore ReplyChief</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {internalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-slate-500 hover:text-blue-400 transition-colors underline underline-offset-2"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <a href="https://replychief.com/" target="_blank" rel="noopener noreferrer">
              <img src="https://replychief.com/asset/logo.png" alt="ReplyChief" className="h-5 w-auto opacity-60 hover:opacity-100 transition-opacity duration-200" />
            </a>
            <span>
              © 2026 RFQ Autopilot. A product of{' '}
              <a
                href="https://inoviqa.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                Inoviqa
              </a>
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="https://replychief.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://replychief.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="https://replychief.com/support"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

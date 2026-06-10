import { motion } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { emoji: '📧', label: 'Email', href: 'mailto:malmeghna654@gmial.com' },
  { emoji: '💼', label: 'LinkedIn', href: '#' },
  { emoji: '🐙', label: 'GitHub', href: 'https://github.com/Meghna-333' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative">
      {/* Top gradient divider */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyber-purple-500/50 to-transparent" />
      <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-pink-500/30 to-transparent mt-px" />

      {/* Footer content */}
      <div className="bg-gradient-to-b from-[#050510] via-[#06061a] to-[#030308]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
            {/* Logo and tagline */}
            <div className="md:col-span-5">
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-1 mb-4"
              >
                <span className="text-3xl font-bold font-outfit gradient-text">MM</span>
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-cyber-purple-500 to-neon-pink-500 group-hover:shadow-lg group-hover:shadow-cyber-purple-500/50 transition-shadow duration-300" />
              </motion.button>
              <p className="text-gray-400 font-inter text-sm leading-relaxed max-w-xs mb-6">
                Building the future, one line of code at a time.
              </p>
              {/* Social links */}
              <div className="flex gap-3">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-base hover:border-cyber-purple-500/40 hover:bg-cyber-purple-500/10 transition-all duration-300"
                    aria-label={link.label}
                  >
                    {link.emoji}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Navigation links */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-semibold text-white font-outfit uppercase tracking-wider mb-5">
                Navigate
              </h4>
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-gray-500 hover:text-gray-200 transition-colors duration-300 font-inter w-fit relative group"
                  >
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-cyber-purple-500 to-neon-pink-500 group-hover:w-full transition-all duration-300" />
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Connect section */}
            <div className="md:col-span-4">
              <h4 className="text-sm font-semibold text-white font-outfit uppercase tracking-wider mb-5">
                Get in Touch
              </h4>
              <div className="space-y-3">
                <a
                  href="mailto:malmeghna654@gmial.com"
                  className="flex items-center gap-3 text-sm text-gray-500 hover:text-gray-200 transition-colors duration-300 font-inter group"
                >
                  <span className="text-base">📧</span>
                  <span className="relative">
                    malmeghna654@gmial.com
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-cyber-purple-500 to-electric-blue-500 group-hover:w-full transition-all duration-300" />
                  </span>
                </a>
                <div className="flex items-center gap-3 text-sm text-gray-500 font-inter">
                  <span className="text-base">📍</span>
                  <span>India</span>
                </div>
              </div>

              {/* Back to top button */}
              <motion.button
                onClick={scrollToTop}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 px-5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs text-gray-400 hover:text-white hover:border-white/20 transition-all duration-300 font-inter flex items-center gap-2"
              >
                <span>Back to Top</span>
                <span className="text-sm">↑</span>
              </motion.button>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 pt-8 border-t border-white/5">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-600 font-inter">
                © 2026 Meghna Mal. All rights reserved.
              </p>
              <p className="text-xs text-gray-600 font-inter flex items-center gap-1.5">
                Made with <span className="text-cyber-purple-400">💜</span> and{' '}
                <span className="bg-gradient-to-r from-cyber-purple-400 to-electric-blue-400 bg-clip-text text-transparent font-semibold">
                  AI
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';

export default function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-cyber-purple-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-neon-pink-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-electric-blue-500/3 rounded-full blur-3xl pointer-events-none" />

      <div ref={sectionRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="badge">LET'S CONNECT</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold font-outfit mt-6"
          >
            Got an Idea?{' '}
            <span className="gradient-text">Let's Talk</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-gray-400 font-inter max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
          >
            Whether it's a collaboration, mentorship opportunity, or just a chat about AI and chess — I'd love to hear from you.
          </motion.p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-6 md:p-8 relative overflow-hidden">
              {/* Decorative corner gradient */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyber-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="relative space-y-6"
                  >
                    {/* Name field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.4 }}
                    >
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 font-inter mb-2"
                      >
                        Your Name
                      </label>
                      <div className={`relative rounded-xl transition-all duration-300 ${focusedField === 'name' ? 'ring-1 ring-cyber-purple-500/50' : ''}`}>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Enter your name"
                          required
                          className="w-full px-5 py-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 font-inter text-sm focus:outline-none focus:border-cyber-purple-500/50 focus:bg-white/[0.06] transition-all duration-300 backdrop-blur-sm"
                        />
                      </div>
                    </motion.div>

                    {/* Email field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 font-inter mb-2"
                      >
                        Email Address
                      </label>
                      <div className={`relative rounded-xl transition-all duration-300 ${focusedField === 'email' ? 'ring-1 ring-electric-blue-500/50' : ''}`}>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          placeholder="you@example.com"
                          required
                          className="w-full px-5 py-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 font-inter text-sm focus:outline-none focus:border-electric-blue-500/50 focus:bg-white/[0.06] transition-all duration-300 backdrop-blur-sm"
                        />
                      </div>
                    </motion.div>

                    {/* Message field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.6 }}
                    >
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-300 font-inter mb-2"
                      >
                        Your Message
                      </label>
                      <div className={`relative rounded-xl transition-all duration-300 ${focusedField === 'message' ? 'ring-1 ring-neon-pink-500/50' : ''}`}>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Tell me about your idea, project, or just say hi..."
                          rows={5}
                          required
                          className="w-full px-5 py-4 rounded-xl bg-white/[0.04] border border-white/10 text-white placeholder-gray-600 font-inter text-sm focus:outline-none focus:border-neon-pink-500/50 focus:bg-white/[0.06] transition-all duration-300 resize-none backdrop-blur-sm"
                        />
                      </div>
                    </motion.div>

                    {/* Submit button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.7 }}
                    >
                      <button
                        type="submit"
                        className="group relative w-full sm:w-auto px-8 py-4 rounded-xl font-outfit font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-cyber-purple-500/25"
                      >
                        {/* Button gradient background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple-500 to-neon-pink-500 rounded-xl" />
                        <div className="absolute inset-0 bg-gradient-to-r from-cyber-purple-400 to-neon-pink-400 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        {/* Glow effect on hover */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyber-purple-500/40 to-neon-pink-500/40 rounded-xl blur-lg opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
                        <span className="relative flex items-center justify-center gap-2">
                          Send Message
                          <motion.span
                            className="inline-block"
                            whileHover={{ x: 4 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                          >
                            →
                          </motion.span>
                        </span>
                      </button>
                    </motion.div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="thankyou"
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
                    className="relative flex flex-col items-center justify-center py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="text-6xl mb-6"
                    >
                      🚀
                    </motion.div>
                    <h3 className="text-2xl md:text-3xl font-bold font-outfit gradient-text mb-4">
                      Message Sent!
                    </h3>
                    <p className="text-gray-400 font-inter max-w-md">
                      Thanks for reaching out! I'll get back to you as soon as possible. In the meantime, feel free to explore more of my work.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', message: '' });
                      }}
                      className="mt-8 px-6 py-3 rounded-lg bg-white/[0.06] border border-white/10 text-sm text-gray-300 hover:text-white hover:border-white/20 transition-all duration-300 font-inter"
                    >
                      Send Another Message
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Email card */}
            <div className="glass-card p-6 group hover:border-white/20 transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-purple-500/20 to-electric-blue-500/20 border border-cyber-purple-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-cyber-purple-500/50 transition-colors">
                  <span className="text-2xl">📧</span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-400 font-inter mb-1">Email</h4>
                  <p className="text-white font-inter text-sm">malmeghna654@gmial.com</p>
                </div>
              </div>
            </div>

            {/* Location card */}
            <div className="glass-card p-6 group hover:border-white/20 transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-pink-500/20 to-mustard-500/20 border border-neon-pink-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-neon-pink-500/50 transition-colors">
                  <span className="text-2xl">📍</span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-400 font-inter mb-1">Location</h4>
                  <p className="text-white font-inter text-sm">India</p>
                </div>
              </div>
            </div>

            {/* Availability card */}
            <div className="glass-card p-6 group hover:border-white/20 transition-all duration-500">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-electric-blue-500/20 to-cyber-purple-500/20 border border-electric-blue-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-electric-blue-500/50 transition-colors">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-400 font-inter mb-1">Availability</h4>
                  <p className="text-white font-inter text-sm">Open for collaborations</p>
                </div>
              </div>
            </div>

            {/* Quick connect */}
            <div className="glass-card p-6 relative overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyber-purple-500/10 rounded-full blur-2xl pointer-events-none" />
              <h4 className="text-sm font-medium text-gray-400 font-inter mb-4">Quick Connect</h4>
              <div className="flex gap-3">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="mailto:malmeghna654@gmial.com"
                  className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-lg hover:border-cyber-purple-500/40 hover:bg-cyber-purple-500/10 transition-all duration-300"
                  aria-label="Email"
                >
                  📧
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="#"
                  className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-lg hover:border-electric-blue-500/40 hover:bg-electric-blue-500/10 transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  💼
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://github.com/Meghna-333"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-lg hover:border-neon-pink-500/40 hover:bg-neon-pink-500/10 transition-all duration-300"
                  aria-label="GitHub"
                >
                  🐙
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Floating label input component
function FloatingInput({
  label,
  type = 'text',
  id,
  placeholder,
  rows,
}: {
  label: string;
  type?: string;
  id: string;
  placeholder?: string;
  rows?: number;
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const InputComponent = rows ? 'textarea' : 'input';

  return (
    <div className="relative">
      <motion.label
        htmlFor={id}
        className="absolute left-4 transition-all duration-200 pointer-events-none text-dark-400"
        animate={{
          top: isFocused || hasValue ? '-8px' : rows ? '16px' : '50%',
          translateY: isFocused || hasValue ? 0 : rows ? 0 : '-50%',
          fontSize: isFocused || hasValue ? '12px' : '14px',
          color: isFocused ? '#f97316' : '#64748b',
          backgroundColor: isFocused || hasValue ? '#0f172a' : 'transparent',
          paddingLeft: isFocused || hasValue ? '4px' : '0px',
          paddingRight: isFocused || hasValue ? '4px' : '0px',
        }}
      >
        {label}
      </motion.label>
      <InputComponent
        type={type}
        id={id}
        rows={rows}
        className="w-full px-4 py-4 rounded-xl bg-dark-800/30 border border-dark-700/50 text-white placeholder-transparent focus:outline-none focus:border-ava-500/50 focus:ring-1 focus:ring-ava-500/50 transition-all resize-none"
        placeholder={placeholder}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          setIsFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
      />
    </div>
  );
}

// Animated contact method card
function ContactMethod({
  icon,
  label,
  value,
  href,
  gradient,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  gradient: string;
  delay: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const Component = href ? motion.a : motion.div;

  return (
    <Component
      href={href}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group flex items-center gap-5 p-4 rounded-2xl cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 8, backgroundColor: 'rgba(255, 255, 255, 0.02)' }}
    >
      <motion.div
        className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0`}
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 5 : 0,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      >
        {icon}
        <motion.div
          className="absolute inset-0 rounded-2xl bg-white/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
      <div>
        <p className="text-sm text-dark-400 mb-1">{label}</p>
        <motion.p
          className="text-lg font-display font-semibold text-white"
          animate={{ color: isHovered ? '#f97316' : '#ffffff' }}
          transition={{ duration: 0.2 }}
        >
          {value}
        </motion.p>
      </div>
    </Component>
  );
}

export function Contact() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  // Mouse position for form card glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const glowY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 md:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Animated ambient effects */}
      <motion.div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-ava-500/10 blur-[150px]"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px]"
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left side - Text content */}
          <div ref={headerRef}>
            <motion.div
              className="flex items-center gap-4 mb-8"
              initial={{ opacity: 0, x: -30 }}
              animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="w-12 h-px bg-gradient-to-r from-ava-500 to-transparent"
                initial={{ scaleX: 0 }}
                animate={isHeaderInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ transformOrigin: 'left' }}
              />
              <span className="text-ava-500 text-sm font-semibold tracking-[0.2em] uppercase">
                Get in Touch
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]"
                initial={{ y: 100 }}
                animate={isHeaderInView ? { y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                Let's build
              </motion.h2>
            </div>
            <div className="overflow-hidden">
              <motion.h2
                className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]"
                initial={{ y: 100 }}
                animate={isHeaderInView ? { y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-gradient">something amazing</span>
              </motion.h2>
            </div>

            <motion.p
              className="text-xl text-dark-400 mt-8 mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Have a project in mind? We'd love to hear about it.
              Drop us a line and let's explore how we can help bring
              your vision to life.
            </motion.p>

            {/* Contact methods */}
            <div className="space-y-2">
              <ContactMethod
                icon={
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                }
                label="Email us at"
                value="hello@ava.studio"
                href="mailto:hello@ava.studio"
                gradient="from-ava-500 to-orange-500"
                delay={0.4}
              />

              <ContactMethod
                icon={
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                }
                label="Message us on"
                value="Telegram"
                href="https://t.me/ava_studio"
                gradient="from-blue-500 to-cyan-500"
                delay={0.5}
              />

              <ContactMethod
                icon={
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
                label="Based in"
                value="Ukraine"
                gradient="from-purple-500 to-pink-500"
                delay={0.6}
              />
            </div>
          </div>

          {/* Right side - Contact form card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative"
            onMouseMove={handleMouseMove}
          >
            {/* Dynamic glow effect */}
            <motion.div
              className="absolute -inset-px rounded-3xl opacity-0 hover:opacity-100 transition-opacity duration-500"
              style={{
                background: useTransform(
                  [glowX, glowY],
                  ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(249, 115, 22, 0.15), transparent 40%)`
                ),
              }}
            />

            {/* Card glow border */}
            <div className="absolute -inset-px bg-gradient-to-r from-ava-500/20 via-purple-500/20 to-blue-500/20 rounded-3xl blur-sm" />

            <div className="relative p-8 md:p-10 rounded-3xl bg-dark-900/80 border border-dark-800/50 backdrop-blur-xl overflow-hidden">
              {/* Animated corner accents */}
              <motion.div
                className="absolute top-0 right-0 w-32 h-32"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="absolute top-4 right-4 w-20 h-20 border-t-2 border-r-2 border-ava-500/20 rounded-tr-3xl" />
              </motion.div>
              <motion.div
                className="absolute bottom-0 left-0 w-32 h-32"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <div className="absolute bottom-4 left-4 w-20 h-20 border-b-2 border-l-2 border-blue-500/20 rounded-bl-3xl" />
              </motion.div>

              <motion.h3
                className="font-display text-2xl font-semibold text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Start a conversation
              </motion.h3>
              <motion.p
                className="text-dark-400 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                Fill out the form below and we'll get back to you within 24 hours.
              </motion.p>

              <form className="space-y-6">
                <motion.div
                  className="grid md:grid-cols-2 gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <FloatingInput label="Name" id="name" placeholder="John Doe" />
                  <FloatingInput label="Email" type="email" id="email" placeholder="john@company.com" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="relative">
                    <select
                      id="project"
                      className="w-full px-4 py-4 rounded-xl bg-dark-800/30 border border-dark-700/50 text-white focus:outline-none focus:border-ava-500/50 focus:ring-1 focus:ring-ava-500/50 transition-all appearance-none cursor-pointer"
                      defaultValue=""
                    >
                      <option value="" disabled className="bg-dark-900">Select a project type</option>
                      <option value="mobile" className="bg-dark-900">Mobile App Development</option>
                      <option value="web" className="bg-dark-900">Web Application</option>
                      <option value="ai" className="bg-dark-900">AI Integration</option>
                      <option value="automation" className="bg-dark-900">Workflow Automation</option>
                      <option value="other" className="bg-dark-900">Other</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-5 h-5 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  <FloatingInput
                    label="Tell us about your project"
                    id="message"
                    rows={4}
                    placeholder="Describe your project, goals, and timeline..."
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  className="group relative w-full py-4 px-6 rounded-xl overflow-hidden font-semibold text-lg"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {/* Button background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-ava-500 to-orange-500" />

                  {/* Shine effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />

                  {/* Button content */}
                  <span className="relative flex items-center justify-center gap-3 text-white">
                    <span>Send Message</span>
                    <motion.svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      initial={{ x: 0 }}
                      whileHover={{ x: 4 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </motion.svg>
                  </span>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

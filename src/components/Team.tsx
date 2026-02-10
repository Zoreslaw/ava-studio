import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

const team = [
  {
    name: 'Arick Vigas',
    role: 'Founder & Tech Lead',
    shortBio: 'Full-stack architect leading product vision, technical strategy, and AI integrations.',
    fullBio: `Software developer with extensive experience in building AI-powered applications and leading technical teams. Specializes in AI integration, mobile development, and creating products that solve real business problems.

Areas of expertise:
• AI Integration & LLM Applications
• Full-Stack Architecture
• Mobile Development (React Native)
• Product Strategy & Technical Leadership
• Team Coordination & Project Management`,
    skills: ['React Native', 'TypeScript', 'Node.js', 'AI/ML', 'System Architecture'],
    image: '/images/arick.jpg',
    gradient: 'from-ava-500 to-orange-500',
    accentColor: '#f97316',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
      email: 'arick@ava.studio',
    },
  },
  {
    name: 'Zoreslav Sushko',
    role: 'Full-Stack & Mobile Developer',
    shortBio: 'Full-stack and mobile developer specializing in React Native and AI-integrated applications.',
    fullBio: `Full-stack and mobile developer with hands-on experience building real products in startup and freelance environments. Core contributor to AVA Books, developing mobile features, front-end components, and AI-integrated workflows.

Technical focus:
• Mobile Development with React Native
• Full-Stack Web Applications
• AI Integration & Workflows
• REST API Design & Implementation
• Rapid Prototyping & Product Development

Computer Science background from Silesian University of Technology. Delivers end-to-end solutions from concept to production.`,
    skills: ['React Native', 'TypeScript', 'React.js', 'Node.js', 'Python'],
    image: '/images/zoreslav.jpg',
    gradient: 'from-blue-500 to-cyan-500',
    accentColor: '#0ea5e9',
    socials: {
      linkedin: 'https://linkedin.com/in/zoreslav-sushko-873015335',
      github: 'https://github.com/Zoreslaw',
      email: 'zoriksushko@gmail.com',
    },
  },
  {
    name: 'Nina Novoselska',
    role: 'Software Developer',
    shortBio: 'Creative developer with a passion for user experience and elegant solutions.',
    fullBio: `Creative developer dedicated to crafting beautiful, intuitive interfaces. Combines technical skills with an eye for design to bring ideas to life through thoughtful implementation.

Specializations:
• Frontend Development
• UI/UX Implementation
• React & React Native
• Animation & Interactions
• Responsive Design`,
    skills: ['React', 'TypeScript', 'CSS/Tailwind', 'Framer Motion', 'UI Design'],
    image: '/images/nira.jpg',
    gradient: 'from-purple-500 to-pink-500',
    accentColor: '#a855f7',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
];

// 3D card tilt hook
function useCardTilt(intensity: number = 10) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 300 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const percentX = (e.clientX - centerX) / (rect.width / 2);
      const percentY = (e.clientY - centerY) / (rect.height / 2);

      rotateY.set(percentX * intensity);
      rotateX.set(-percentY * intensity);
    };

    const handleMouseLeave = () => {
      rotateX.set(0);
      rotateY.set(0);
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [intensity, rotateX, rotateY]);

  return { ref, rotateX: springRotateX, rotateY: springRotateY };
}

// Team member modal for detailed profile
function TeamModal({ member, onClose }: { member: typeof team[0]; onClose: () => void }) {
  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-dark-950/95 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal content */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-2xl mx-4 rounded-3xl bg-dark-900 border border-dark-800 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <motion.button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-dark-800/80 backdrop-blur flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all"
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>

        {/* Header with gradient */}
        <div className={`relative h-48 bg-gradient-to-br ${member.gradient}`}>
          <div className="absolute inset-0 bg-black/20" />
          <motion.div
            className="absolute top-10 right-10 w-48 h-48 rounded-full bg-white/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

          {/* Avatar */}
          <div className="absolute -bottom-16 left-8 md:left-10">
            <motion.div
              className={`relative w-32 h-32 rounded-2xl overflow-hidden border-4 border-dark-900 shadow-2xl`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* Content */}
        <div className="pt-20 pb-8 px-8 md:px-10">
          {/* Name & role */}
          <motion.div
            className="mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">
              {member.name}
            </h2>
            <p className="text-lg font-medium" style={{ color: member.accentColor }}>
              {member.role}
            </p>
          </motion.div>

          {/* Bio */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="flex items-center gap-3 text-sm font-semibold text-dark-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-gradient-to-r from-dark-600 to-transparent" />
              About
            </h3>
            <p className="text-dark-300 leading-relaxed whitespace-pre-line">
              {member.fullBio}
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="flex items-center gap-3 text-sm font-semibold text-dark-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-gradient-to-r from-dark-600 to-transparent" />
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-full text-sm font-medium border border-dark-700/50"
                  style={{
                    background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))`,
                    color: member.accentColor
                  }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="flex items-center gap-3 text-sm font-semibold text-dark-400 uppercase tracking-wider mb-4">
              <span className="w-8 h-px bg-gradient-to-r from-dark-600 to-transparent" />
              Connect
            </h3>
            <div className="flex gap-3">
              {member.socials.linkedin && (
                <motion.a
                  href={member.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1, backgroundColor: member.accentColor }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </motion.a>
              )}
              {member.socials.github && (
                <motion.a
                  href={member.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1, backgroundColor: member.accentColor }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </motion.a>
              )}
              {member.socials.email && (
                <motion.a
                  href={`mailto:${member.socials.email}`}
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:text-white transition-all"
                  whileHover={{ scale: 1.1, backgroundColor: member.accentColor }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </motion.a>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TeamCard({ member, index }: { member: typeof team[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const tilt = useCardTilt(8);

  // Mouse position for spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useSpring(mouseX, { damping: 30, stiffness: 200 });
  const spotlightY = useSpring(mouseY, { damping: 30, stiffness: 200 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <>
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.8,
          delay: index * 0.15,
          ease: [0.21, 0.47, 0.32, 0.98]
        }}
        className="group relative cursor-pointer"
        style={{ perspective: 1000 }}
      >
        <motion.div
          ref={tilt.ref}
          className="relative"
          style={{
            rotateX: tilt.rotateX,
            rotateY: tilt.rotateY,
            transformStyle: 'preserve-3d',
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseMove={handleMouseMove}
          onClick={() => setShowModal(true)}
        >
          {/* Spotlight effect */}
          <motion.div
            className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: useTransform(
                [spotlightX, spotlightY],
                ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, ${member.accentColor}15, transparent 40%)`
              ),
            }}
          />

          {/* Glow effect */}
          <motion.div
            className={`absolute -inset-1 rounded-3xl bg-gradient-to-r ${member.gradient} opacity-0 blur-xl transition-opacity duration-500`}
            animate={{ opacity: isHovered ? 0.3 : 0 }}
          />

          <div className="relative overflow-hidden rounded-3xl bg-dark-900/60 border border-dark-800/50 backdrop-blur-sm">
            {/* Image section */}
            <div className="relative aspect-[4/5] overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-10 z-10`} />

              <motion.img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
                animate={{
                  scale: isHovered ? 1.08 : 1,
                  filter: isHovered ? 'brightness(1.1)' : 'brightness(1)',
                }}
                transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-transparent z-20" />

              {/* Content on image */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-30">
                <motion.h3
                  className="font-display text-2xl font-bold text-white mb-1"
                  animate={{ y: isHovered ? -8 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {member.name}
                </motion.h3>
                <motion.p
                  className="font-medium"
                  style={{ color: member.accentColor }}
                  animate={{ y: isHovered ? -4 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.02 }}
                >
                  {member.role}
                </motion.p>
              </div>

              {/* View profile indicator */}
              <motion.div
                className="absolute top-6 right-6 z-30"
                initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                animate={{
                  opacity: isHovered ? 1 : 0,
                  scale: isHovered ? 1 : 0.5,
                  rotate: isHovered ? 0 : -45,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: member.accentColor }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </motion.div>
            </div>

            {/* Info section */}
            <div className="p-6">
              <motion.p
                className="text-dark-400 text-sm leading-relaxed mb-4"
                animate={{ opacity: isHovered ? 1 : 0.8 }}
              >
                {member.shortBio}
              </motion.p>

              {/* Skills preview */}
              <div className="flex flex-wrap gap-2">
                {member.skills.slice(0, 3).map((skill, i) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1 rounded-full bg-dark-800/80 text-dark-400 text-xs font-medium border border-dark-700/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.15 + 0.3 + i * 0.05 }}
                    whileHover={{
                      backgroundColor: `${member.accentColor}15`,
                      borderColor: `${member.accentColor}40`,
                      color: member.accentColor
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
                {member.skills.length > 3 && (
                  <motion.span
                    className="px-3 py-1 rounded-full bg-dark-800/80 text-dark-500 text-xs font-medium"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.15 + 0.45 }}
                  >
                    +{member.skills.length - 3}
                  </motion.span>
                )}
              </div>
            </div>

            {/* Bottom gradient line */}
            <motion.div
              className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${member.gradient}`}
              initial={{ width: 0 }}
              animate={{ width: isHovered ? '100%' : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <TeamModal member={member} onClose={() => setShowModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

export function Team() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section id="team" className="relative py-32 md:py-40 overflow-hidden">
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

      {/* Ambient effects */}
      <motion.div
        className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-[150px]"
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-ava-500/5 blur-[120px]"
        animate={{
          x: [0, -20, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          className="max-w-3xl mb-20 md:mb-28"
        >
          <motion.div
            className="flex items-center gap-4 mb-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="w-12 h-px bg-gradient-to-r from-purple-500 to-transparent"
              initial={{ scaleX: 0 }}
              animate={isHeaderInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ transformOrigin: 'left' }}
            />
            <span className="text-purple-400 text-sm font-semibold tracking-[0.2em] uppercase">
              Our Team
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]"
              initial={{ y: 100 }}
              animate={isHeaderInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              The people behind
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]"
              initial={{ y: 100 }}
              animate={isHeaderInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-ava-400 bg-clip-text text-transparent">the magic</span>
            </motion.h2>
          </div>

          <motion.p
            className="text-xl text-dark-400 mt-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            A small, focused team of passionate builders. Click on any team member
            to learn more about their expertise and background.
          </motion.p>
        </motion.div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {team.map((member, index) => (
            <TeamCard key={member.name} member={member} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.a
            href="#contact"
            className="group inline-flex items-center gap-4 px-8 py-4 rounded-full bg-dark-900/50 border border-dark-800 text-white font-semibold backdrop-blur-sm"
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(168, 85, 247, 0.3)',
              backgroundColor: 'rgba(168, 85, 247, 0.05)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Interested in working together?</span>
            <motion.div
              className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center"
              whileHover={{ rotate: 45 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.div>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

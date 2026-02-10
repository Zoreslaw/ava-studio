import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Project data with real screenshots
const projects = [
  {
    id: 'ava-books',
    category: 'Mobile Application',
    title: 'AVA Books',
    subtitle: 'AI-Powered Reading Experience',
    description: 'AI-powered mobile reading application designed to enhance the learning experience with intelligent text analysis, translation, and personalized reading assistance.',
    fullDescription: `AVA Books transforms how people engage with literature by combining modern mobile technology with AI capabilities. The app features intelligent text selection with instant translation and explanation, AI-powered chat for discussing book content, personalized reading goals, and a beautiful dark mode reading experience.

Key achievements:
• Built cross-platform app serving iOS and Android users
• Integrated AI features for text analysis and comprehension
• Designed intuitive UX for seamless reading experience
• Implemented offline reading with smart sync`,
    role: 'Full-Stack / Mobile Developer',
    tags: ['React Native', 'AI Integration', 'TypeScript', 'Firebase'],
    screenshots: [
      '/projects/ava-books/sign-in.png',
      '/projects/ava-books/home.png',
      '/projects/ava-books/library.png',
      '/projects/ava-books/reader.png',
      '/projects/ava-books/chat.png',
      '/projects/ava-books/book-info.png',
      '/projects/ava-books/profile.png',
    ],
    color: 'from-amber-500 via-orange-500 to-red-500',
    accentColor: '#f97316',
    year: '2024',
    featured: true,
  },
  {
    id: 'workflow-bot',
    category: 'AI Automation',
    title: 'Telegram Workflow Assistant',
    subtitle: 'AI-Powered Task Management',
    description: 'Intelligent Telegram bot for property management teams using OpenAI function calling to automate task management and team coordination.',
    fullDescription: `Developed an AI-powered Telegram assistant for cleaning staff to manage apartment tasks, track workflow updates and streamline daily operations. The bot uses OpenAI's API with function calling to understand user intent and automatically trigger actions.

Key features:
• Natural language task management
• Automatic status updates and reporting
• Multi-language support (Ukrainian interface)
• Real-time team coordination
• Issue reporting and tracking`,
    role: 'AI Chatbot & Automation Developer',
    tags: ['Node.js', 'OpenAI API', 'Telegram API', 'Function Calling'],
    screenshots: [
      '/projects/telegram-bot/tasks.png',
      '/projects/telegram-bot/menu.png',
      '/projects/telegram-bot/edit.png',
    ],
    color: 'from-blue-500 via-cyan-500 to-teal-500',
    accentColor: '#0ea5e9',
    year: '2024',
    featured: true,
  },
  {
    id: 'voice-assistant',
    category: 'Voice AI',
    title: 'Kvitka Polonyny Voice Assistant',
    subtitle: 'Conversational AI Prototype',
    description: 'AI-powered voice assistant prototype for a wellness center, processing spoken requests and providing intelligent responses.',
    fullDescription: `Developed an AI-powered voice assistant prototype for the Kvitka Polonyny wellness center. The assistant processes spoken requests, interprets user intent, and provides relevant responses using an AI backend.

Technical highlights:
• Real-time speech recognition and synthesis
• Visual audio waveform feedback
• Context-aware conversation handling
• Clean, accessible interface design`,
    role: 'AI Integrator & Software Developer',
    tags: ['Speech Synthesis', 'AI Backend', 'Full-Stack', 'Prototyping'],
    screenshots: [
      '/projects/voice-assistant/main.png',
    ],
    color: 'from-violet-500 via-purple-500 to-fuchsia-500',
    accentColor: '#8b5cf6',
    year: '2024',
    featured: true,
    link: 'https://www.kvitkapolonyny.com',
  },
  {
    id: 'ogs-media',
    category: 'Web Platform',
    title: 'OGS Media',
    subtitle: 'Custom Blog & Content Platform',
    description: 'Modern blog platform built with WordPress CMS and React frontend, featuring a clean responsive interface and scalable content architecture.',
    fullDescription: `Developed a custom blog platform for OGS Media using WordPress as the CMS and React for the frontend. The site features a striking dark design with custom typography and smooth animations.

Deliverables:
• Custom WordPress theme development
• React-based frontend with TypeScript
• API communication between WordPress (PHP) and React
• Responsive design for all devices
• Content management system setup`,
    role: 'Full-Stack Developer',
    tags: ['React', 'WordPress', 'TypeScript', 'PHP'],
    screenshots: [
      '/projects/ogs-media/home.png',
      '/projects/ogs-media/stories.png',
      '/projects/ogs-media/insights.png',
      '/projects/ogs-media/article.png',
    ],
    color: 'from-rose-500 via-pink-500 to-orange-500',
    accentColor: '#f43f5e',
    year: '2024',
    featured: true,
  },
  {
    id: 'uhy-assistant',
    category: 'Enterprise Solution',
    title: 'UHY AI Email Assistant',
    subtitle: 'Outlook Add-in for Smart Replies',
    description: 'Outlook add-in for corporate communication that generates AI-powered email replies directly within Microsoft Outlook.',
    fullDescription: `Developed an Outlook add-in for UHY Prostrir that generates AI-powered email replies directly inside Microsoft Outlook. The solution streamlines communication and increases productivity for corporate users.

Features:
• Seamless Outlook integration
• Context-aware email reply generation
• Real-time AI response streaming
• Professional enterprise UI design
• Backend LLM service integration`,
    role: 'Software Developer / Office Add-ins',
    tags: ['Microsoft Outlook', 'TypeScript', 'React', 'LLM'],
    screenshots: [
      '/projects/uhy-assistant/generating.png',
      '/projects/uhy-assistant/waiting.png',
      '/projects/uhy-assistant/result.png',
      '/projects/uhy-assistant/stopped.png',
    ],
    color: 'from-emerald-500 via-green-500 to-teal-500',
    accentColor: '#10b981',
    year: '2024',
    featured: true,
  },
];

// Optimized mouse spotlight effect hook with RAF throttling
function useSpotlight() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rafId = useRef<number>();
  // Use lower stiffness/damping for smoother, less CPU-intensive animation
  const spotlightX = useSpring(mouseX, { damping: 50, stiffness: 100 });
  const spotlightY = useSpring(mouseY, { damping: 50, stiffness: 100 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    // Cancel previous frame for throttling
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const rect = e.currentTarget?.getBoundingClientRect();
      if (rect) {
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }
    });
  }, [mouseX, mouseY]);

  return { spotlightX, spotlightY, handleMouseMove };
}

// Phone mockup component for mobile screenshots
function PhoneMockup({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative bg-gradient-to-b from-zinc-700 to-zinc-900 rounded-[2rem] p-1.5 shadow-2xl shadow-black/60">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-10" />
        <div className="relative bg-black rounded-[1.6rem] overflow-hidden">
          <img
            src={src}
            alt={alt}
            className="w-full h-auto"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

// Browser mockup for web screenshots
function BrowserMockup({ src, alt, className = '', url = '' }: { src: string; alt: string; className?: string; url?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="bg-zinc-800 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900/80 border-b border-zinc-700/50">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          {url && (
            <div className="flex-1 mx-4">
              <div className="bg-zinc-700/50 rounded-lg px-4 py-1.5 text-zinc-500 text-xs font-mono">
                {url}
              </div>
            </div>
          )}
        </div>
        <img
          src={src}
          alt={alt}
          className="w-full h-auto"
          loading="lazy"
        />
      </div>
    </div>
  );
}

// Outlook add-in panel mockup
function OutlookPanelMockup({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="bg-white rounded-lg overflow-hidden shadow-2xl shadow-black/40 border border-zinc-200">
        {/* Outlook-style header */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#0078d4] text-white">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 7.387v10.478c0 .23-.08.424-.238.576-.158.154-.352.23-.58.23h-8.547v-6.959l1.6 1.229c.102.086.221.127.357.127.136 0 .262-.05.379-.152l.758-.657c.107-.097.16-.212.16-.343 0-.131-.058-.249-.172-.352l-4.443-3.756v-.902h10.088c.228 0 .422.076.58.23.158.152.238.346.238.576v-.325zM14.635 7.387v.633l-3.27 2.882-8.166-5.26h10.856c.228 0 .422.076.58.23.158.152.238.346.238.576v.939zm-14.397.676l7.953 5.146-7.953 6.16V8.063zM24 5.387c0-.228-.08-.422-.238-.58-.158-.158-.352-.238-.58-.238H.818c-.228 0-.422.08-.58.238-.158.158-.238.352-.238.58v.676l11.365 7.316L24 6.063v-.676z"/>
            </svg>
            <span className="text-xs font-medium">Reply with AI</span>
          </div>
          <button className="text-white/80 hover:text-white">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <img
          src={src}
          alt={alt}
          className="w-full h-auto"
          loading="lazy"
        />
      </div>
    </div>
  );
}

// Animated section number
function SectionNumber() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let current = 0;
    const interval = setInterval(() => {
      current++;
      setCount(current);
      if (current >= 5) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      className="absolute -left-4 md:left-0 top-0 font-display text-[12rem] md:text-[16rem] font-bold text-dark-900/50 select-none pointer-events-none leading-none"
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {count.toString().padStart(2, '0')}
    </motion.div>
  );
}

// Project modal for detailed view
function ProjectModal({ project, onClose }: { project: typeof projects[0]; onClose: () => void }) {
  const [activeScreenshot, setActiveScreenshot] = useState(0);

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveScreenshot(s => Math.min(s + 1, project.screenshots.length - 1));
      if (e.key === 'ArrowLeft') setActiveScreenshot(s => Math.max(s - 1, 0));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, project.screenshots.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      {/* Backdrop with blur */}
      <motion.div
        className="absolute inset-0 bg-dark-950/95 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="relative w-full max-w-6xl max-h-[90vh] mx-4 overflow-hidden rounded-3xl bg-dark-900 border border-dark-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <motion.button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-dark-800/80 backdrop-blur flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all"
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </motion.button>

        <div className="overflow-y-auto max-h-[90vh] scrollbar-hide">
          {/* Hero section with gradient */}
          <div className={`relative h-64 md:h-80 bg-gradient-to-br ${project.color} overflow-hidden`}>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent" />

            {/* Animated shapes */}
            <motion.div
              className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white/10 blur-3xl"
              animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12">
              <motion.div
                className="flex flex-wrap items-center gap-3 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="px-4 py-1.5 rounded-full text-sm font-bold bg-white/20 backdrop-blur-sm text-white">
                  {project.category}
                </span>
                <span className="text-white/70 text-sm font-mono">{project.year}</span>
              </motion.div>

              <motion.h2
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {project.title}
              </motion.h2>
              <motion.p
                className="text-xl text-white/80"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {project.subtitle}
              </motion.p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            {/* Tags and role */}
            <motion.div
              className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-dark-800"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex flex-wrap gap-2 flex-1">
                {project.tags.map((tag, i) => (
                  <motion.span
                    key={tag}
                    className="px-3 py-1.5 rounded-full bg-dark-800 text-dark-300 text-sm font-medium border border-dark-700/50"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 text-dark-400">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-ava-500 to-orange-500 flex items-center justify-center text-white font-bold text-xs">
                    A
                  </div>
                  <span className="text-sm">{project.role}</span>
                </div>
                {project.link && (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white border border-dark-600 hover:border-dark-500 hover:bg-dark-800 transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Visit Website
                  </motion.a>
                )}
              </div>
            </motion.div>

            {/* Screenshots gallery */}
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="font-display text-xl font-semibold text-white mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-gradient-to-r from-ava-500 to-transparent" />
                Screenshots
              </h3>

              {/* Main screenshot display */}
              <div className="relative mb-6 rounded-2xl overflow-hidden bg-dark-800/50 border border-dark-700/50">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScreenshot}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="p-6 md:p-10 flex justify-center"
                  >
                    {['ava-books', 'workflow-bot'].includes(project.id) ? (
                      <PhoneMockup
                        src={project.screenshots[activeScreenshot]}
                        alt={`${project.title} screenshot`}
                        className="w-48 md:w-60"
                      />
                    ) : project.id === 'uhy-assistant' ? (
                      <OutlookPanelMockup
                        src={project.screenshots[activeScreenshot]}
                        alt={`${project.title} screenshot`}
                        className="w-64 md:w-80"
                      />
                    ) : (
                      <BrowserMockup
                        src={project.screenshots[activeScreenshot]}
                        alt={`${project.title} screenshot`}
                        className="max-w-2xl w-full"
                        url={project.id === 'ogs-media' ? 'ogsmedia.com' : ''}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Navigation arrows */}
                {project.screenshots.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveScreenshot(s => Math.max(s - 1, 0))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-800/80 backdrop-blur flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all disabled:opacity-30"
                      disabled={activeScreenshot === 0}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={() => setActiveScreenshot(s => Math.min(s + 1, project.screenshots.length - 1))}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-dark-800/80 backdrop-blur flex items-center justify-center text-dark-400 hover:text-white hover:bg-dark-700 transition-all disabled:opacity-30"
                      disabled={activeScreenshot === project.screenshots.length - 1}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail strip */}
              {project.screenshots.length > 1 && (
                <div className="flex gap-3 justify-center flex-wrap">
                  {project.screenshots.map((screenshot, index) => (
                    <motion.button
                      key={screenshot}
                      onClick={() => setActiveScreenshot(index)}
                      className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                        activeScreenshot === index
                          ? 'border-ava-500 scale-105'
                          : 'border-dark-700 opacity-60 hover:opacity-100'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <img
                        src={screenshot}
                        alt=""
                        className="w-full h-full object-cover object-top"
                      />
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <h3 className="font-display text-xl font-semibold text-white mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-gradient-to-r from-ava-500 to-transparent" />
                About This Project
              </h3>
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-dark-300 leading-relaxed whitespace-pre-line">
                  {project.fullDescription}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Project card component with advanced hover effects
function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const spotlight = useSpotlight();

  // Determine display type based on project
  const isMobile = ['ava-books', 'workflow-bot'].includes(project.id);
  const isOutlookPlugin = project.id === 'uhy-assistant';

  const handleMouseMove = (e: React.MouseEvent) => {
    spotlight.handleMouseMove(e);
  };

  return (
    <>
      <motion.article
        ref={cardRef}
        initial={{ opacity: 0, y: 80 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{
          duration: 0.9,
          delay: index * 0.15,
          ease: [0.21, 0.47, 0.32, 0.98]
        }}
        className={`group relative cursor-pointer ${project.featured ? 'md:col-span-2' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setShowModal(true)}
        style={{ perspective: 1000 }}
      >
        {/* Spotlight effect */}
        <motion.div
          className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: useTransform(
              [spotlight.spotlightX, spotlight.spotlightY],
              ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(249, 115, 22, 0.1), transparent 40%)`
            ),
          }}
        />

        <motion.div
          className="relative h-full overflow-hidden rounded-3xl bg-dark-900/60 border border-dark-800/50 backdrop-blur-sm"
          animate={{
            borderColor: isHovered ? 'rgba(249, 115, 22, 0.2)' : 'rgba(30, 41, 59, 0.5)',
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Content area */}
          <div className={`relative ${project.featured ? 'grid md:grid-cols-2 gap-0' : ''}`}>
            {/* Text content */}
            <div className="p-8 md:p-10 flex flex-col justify-center">
              <motion.div
                className="flex items-center gap-3 mb-4"
                animate={{ x: isHovered ? 4 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-gradient-to-r ${project.color} text-white`}>
                  {project.category}
                </span>
                <span className="text-dark-500 text-xs font-mono">{project.year}</span>
              </motion.div>

              <motion.h3
                className="font-display text-2xl md:text-3xl font-bold text-white mb-2"
                animate={{ x: isHovered ? 6 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.02 }}
              >
                {project.title}
              </motion.h3>

              <motion.p
                className="text-dark-300 mb-6 line-clamp-2"
                animate={{ x: isHovered ? 4 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.04 }}
              >
                {project.description}
              </motion.p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.slice(0, 3).map((tag, i) => (
                  <motion.span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-dark-800/80 text-dark-400 text-xs font-medium border border-dark-700/50"
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.15 + 0.3 + i * 0.05 }}
                    whileHover={{
                      backgroundColor: 'rgba(249, 115, 22, 0.1)',
                      borderColor: 'rgba(249, 115, 22, 0.3)',
                      color: '#f97316'
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-4">
                <motion.div
                  className="flex items-center gap-2 text-sm font-semibold"
                  style={{ color: project.accentColor }}
                  animate={{ x: isHovered ? 6 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <span>View Case Study</span>
                  <motion.svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    animate={{ x: isHovered ? 4 : 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.div>

                {project.link && (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-dark-400 hover:text-white transition-colors"
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>Visit</span>
                  </motion.a>
                )}
              </div>
            </div>

            {/* Screenshot preview */}
            <div className={`relative ${project.featured ? 'h-full min-h-[320px]' : 'h-64'} overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-[0.08]`} />

              <div className="absolute inset-0 flex items-center justify-center p-4 md:p-6">
                <motion.div
                  className={isMobile ? 'w-36 md:w-44' : isOutlookPlugin ? 'w-40 md:w-48' : 'w-full max-w-md'}
                  animate={{
                    y: isHovered ? -10 : 0,
                    scale: isHovered ? 1.03 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                >
                  {isMobile ? (
                    <PhoneMockup
                      src={project.screenshots[0]}
                      alt={project.title}
                    />
                  ) : isOutlookPlugin ? (
                    <OutlookPanelMockup
                      src={project.screenshots[0]}
                      alt={project.title}
                    />
                  ) : (
                    <BrowserMockup
                      src={project.screenshots[0]}
                      alt={project.title}
                      url={project.id === 'ogs-media' ? 'ogsmedia.com' : ''}
                    />
                  )}
                </motion.div>
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/20 to-transparent" />
            </div>
          </div>

          {/* Animated border on hover */}
          <motion.div
            className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${project.color}`}
            initial={{ width: 0 }}
            animate={{ width: isHovered ? '100%' : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </motion.article>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <ProjectModal project={project} onClose={() => setShowModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

export function Projects() {
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="relative py-32 md:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />

      {/* Ambient effects */}
      <motion.div
        className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full bg-ava-500/5 blur-[150px]"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-[120px]"
        animate={{
          x: [0, -30, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Large background number */}
        <SectionNumber />

        {/* Section header */}
        <motion.div
          ref={headerRef}
          className="relative max-w-3xl mb-20 md:mb-28"
        >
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
              Selected Work
            </span>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]"
              initial={{ y: 100 }}
              animate={isHeaderInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Projects that
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]"
              initial={{ y: 100 }}
              animate={isHeaderInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-gradient">speak for themselves</span>
            </motion.h2>
          </div>

          <motion.p
            className="text-xl text-dark-400 mt-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Real solutions built for real businesses. Click any project to explore
            the full case study with screenshots, technologies, and outcomes.
          </motion.p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-dark-500 text-lg mb-6">Have a project in mind?</p>
          <motion.a
            href="#contact"
            className="group inline-flex items-center gap-4 px-8 py-4 rounded-full bg-dark-900/50 border border-dark-800 text-white font-semibold backdrop-blur-sm"
            whileHover={{
              scale: 1.02,
              borderColor: 'rgba(249, 115, 22, 0.3)',
              backgroundColor: 'rgba(249, 115, 22, 0.05)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>Let's build something together</span>
            <motion.div
              className="w-8 h-8 rounded-full bg-ava-500 flex items-center justify-center"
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

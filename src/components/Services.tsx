import { useRef, useState, useEffect } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

const services = [
  {
    number: '01',
    title: 'AI Integration',
    description: 'Custom AI solutions using OpenAI, voice synthesis, and intelligent automation that enhance user experiences.',
    capabilities: ['OpenAI API', 'Voice Synthesis', 'Function Calling', 'RAG Systems'],
    gradient: 'from-orange-500 to-amber-400',
  },
  {
    number: '02',
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile applications built with React Native for iOS and Android.',
    capabilities: ['React Native', 'iOS', 'Android', 'Expo'],
    gradient: 'from-blue-500 to-cyan-400',
  },
  {
    number: '03',
    title: 'Web Applications',
    description: 'Full-stack web development with React, TypeScript, and scalable backend architectures.',
    capabilities: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    gradient: 'from-purple-500 to-pink-400',
  },
  {
    number: '04',
    title: 'Workflow Automation',
    description: 'Smart bots and integrations that connect your tools and automate repetitive tasks.',
    capabilities: ['Telegram Bots', 'Slack Apps', 'Zapier', 'Custom Integrations'],
    gradient: 'from-emerald-500 to-teal-400',
  },
];

// 3D tilt effect hook (optimized with RAF throttling)
function use3DTilt(intensity: number = 15) {
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rafId = useRef<number>();

  // Lower stiffness for smoother, less CPU-intensive animation
  const springConfig = { damping: 25, stiffness: 200 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Throttle with RAF
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const percentX = (e.clientX - centerX) / (rect.width / 2);
        const percentY = (e.clientY - centerY) / (rect.height / 2);

        rotateY.set(percentX * intensity);
        rotateX.set(-percentY * intensity);
      });
    };

    const handleMouseLeave = () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
      rotateX.set(0);
      rotateY.set(0);
    };

    element.addEventListener('mousemove', handleMouseMove, { passive: true });
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [intensity, rotateX, rotateY]);

  return { ref, rotateX: springRotateX, rotateY: springRotateY };
}

// Animated counter for service numbers
function AnimatedNumber({ number, isInView }: { number: string; isInView: boolean }) {
  const [displayNumber, setDisplayNumber] = useState('00');

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const targetNum = parseInt(number);
    const duration = 20;

    const interval = setInterval(() => {
      frame++;
      if (frame >= duration) {
        setDisplayNumber(number);
        clearInterval(interval);
      } else {
        const current = Math.floor((frame / duration) * targetNum);
        setDisplayNumber(current.toString().padStart(2, '0'));
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isInView, number]);

  return <span className="font-mono">{displayNumber}</span>;
}

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const [isHovered, setIsHovered] = useState(false);
  const tilt = use3DTilt(8);
  const gradientRafId = useRef<number>();

  // Gradient position based on mouse (lower stiffness for performance)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const gradientX = useSpring(mouseX, { damping: 30, stiffness: 150 });
  const gradientY = useSpring(mouseY, { damping: 30, stiffness: 150 });

  const handleMouseMove = (e: React.MouseEvent) => {
    // Throttle with RAF
    if (gradientRafId.current) cancelAnimationFrame(gradientRafId.current);
    gradientRafId.current = requestAnimationFrame(() => {
      const rect = e.currentTarget?.getBoundingClientRect();
      if (rect) {
        mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
        mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
      }
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.15,
        ease: [0.21, 0.47, 0.32, 0.98]
      }}
      className="relative group"
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={tilt.ref}
        className="relative h-full"
        style={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Dynamic gradient background */}
        <motion.div
          className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: useTransform(
              [gradientX, gradientY],
              ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(249, 115, 22, 0.15) 0%, transparent 50%)`
            ),
          }}
        />

        {/* Card content */}
        <div className="relative h-full p-8 md:p-10 rounded-2xl bg-dark-900/50 border border-dark-800/50 backdrop-blur-sm overflow-hidden group-hover:border-dark-700/80 transition-colors duration-500">
          {/* Corner accent */}
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-5 blur-2xl`} />

          {/* Number */}
          <div className="flex items-center justify-between mb-8">
            <motion.div
              className={`text-6xl md:text-7xl font-display font-bold bg-gradient-to-br ${service.gradient} bg-clip-text text-transparent opacity-20`}
              animate={{ opacity: isHovered ? 0.4 : 0.2 }}
              transition={{ duration: 0.3 }}
            >
              <AnimatedNumber number={service.number} isInView={isInView} />
            </motion.div>

            {/* Animated arrow */}
            <motion.div
              className="w-12 h-12 rounded-full border border-dark-700 flex items-center justify-center text-dark-500 group-hover:text-white group-hover:border-ava-500 group-hover:bg-ava-500 transition-all duration-300"
              animate={{
                rotate: isHovered ? 45 : 0,
                scale: isHovered ? 1.1 : 1,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.div>
          </div>

          {/* Title with reveal effect */}
          <motion.h3
            className="font-display text-2xl md:text-3xl font-semibold text-white mb-4"
            animate={{ x: isHovered ? 8 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {service.title}
          </motion.h3>

          {/* Description */}
          <p className="text-dark-400 leading-relaxed mb-8">
            {service.description}
          </p>

          {/* Capabilities with stagger */}
          <div className="flex flex-wrap gap-2">
            {service.capabilities.map((cap, i) => (
              <motion.span
                key={cap}
                className="px-3 py-1.5 rounded-full bg-dark-800/80 text-dark-400 text-sm font-medium border border-dark-700/50"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  delay: index * 0.15 + 0.4 + i * 0.05,
                  type: 'spring',
                  stiffness: 400,
                  damping: 20
                }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: 'rgba(249, 115, 22, 0.1)',
                  borderColor: 'rgba(249, 115, 22, 0.3)',
                  color: '#f97316'
                }}
              >
                {cap}
              </motion.span>
            ))}
          </div>

          {/* Bottom line animation */}
          <motion.div
            className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${service.gradient}`}
            initial={{ width: 0 }}
            animate={{ width: isHovered ? '100%' : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

// Animated section label
function SectionLabel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      className="flex items-center gap-4 mb-8"
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="w-12 h-px bg-gradient-to-r from-ava-500 to-transparent"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ transformOrigin: 'left' }}
      />
      <span className="text-ava-500 text-sm font-semibold tracking-[0.2em] uppercase">
        Our Expertise
      </span>
    </motion.div>
  );
}

export function Services() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={containerRef}
      id="services"
      className="relative py-32 md:py-40 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark-950" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-ava-500/5 blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div ref={headerRef} className="max-w-3xl mb-20">
          <SectionLabel />

          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.95]"
              initial={{ y: 100 }}
              animate={isHeaderInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              Services that
            </motion.h2>
          </div>
          <div className="overflow-hidden">
            <motion.h2
              className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]"
              initial={{ y: 100 }}
              animate={isHeaderInView ? { y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-gradient">drive growth</span>
            </motion.h2>
          </div>

          <motion.p
            className="text-xl text-dark-400 mt-8 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            We combine deep technical expertise with creative problem-solving
            to deliver solutions that transform businesses.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.number} service={service} index={index} />
          ))}
        </div>

        {/* Bottom accent */}
        <motion.div
          className="mt-20 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-6 text-dark-600 text-sm">
            <span className="w-16 h-px bg-gradient-to-r from-transparent to-dark-700" />
            <span className="font-mono tracking-wider">AND MORE</span>
            <span className="w-16 h-px bg-gradient-to-l from-transparent to-dark-700" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

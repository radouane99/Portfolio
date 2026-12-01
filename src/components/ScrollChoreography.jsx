import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
} from 'framer-motion';

/**
 * 1. Physics-Spring Top Scroll Progress Bar (GPU scaleX — 60fps silk)
 */
export function SpringScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[9999] bg-indigo-600 dark:bg-indigo-400 pointer-events-none"
    />
  );
}

/**
 * 2. Editorial Section Reveal (Smooth Apple Expo-Out entrance on scroll)
 */
export function SectionReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 3. Scroll-Drawn Vertical Timeline Spine (Physically draws itself as you scroll!)
 */
export function ScrollTimelineWrapper({ children, dark, className = '' }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className={`relative pl-6 sm:pl-9 ${className}`}>
      {/* Static subtle background track */}
      <div
        aria-hidden="true"
        className={`absolute left-[9px] sm:left-[13px] top-3 bottom-3 w-[2px] rounded-full ${
          dark ? 'bg-zinc-800/80' : 'bg-zinc-200'
        }`}
      />
      {/* Active Scroll-Drawn Deep Indigo Spine */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY, transformOrigin: 'top' }}
        className="absolute left-[9px] sm:left-[13px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-indigo-600 to-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.45)]"
      />
      <div className="space-y-6">{children}</div>
    </div>
  );
}

/**
 * 4. Scroll-Velocity Interactive Tech Marquee
 * Smoothly glides horizontally and accelerates subtly in response to scroll speed & direction
 */
export function VelocityTechMarquee({ items, dark }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 350,
  });
  const velocityFactor = useTransform(smoothVelocity, [-2000, 0, 2000], [-3.5, 0, 3.5]);

  const directionRef = useRef(1);

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 40) / 1000;
    const v = velocityFactor.get();
    if (v < -0.15) directionRef.current = -1;
    else if (v > 0.15) directionRef.current = 1;

    const baseSpeed = 2.8; // gentle % per second
    const moveBy = directionRef.current * (baseSpeed + Math.abs(v) * 4.2) * dt;
    let next = baseX.get() - moveBy;

    // Seamless infinite wrap across -50%..0%
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (val) => `${val}%`);
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-3 select-none">
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 z-10"
        style={{
          background: dark
            ? 'linear-gradient(to right, #09090b, transparent)'
            : 'linear-gradient(to right, #fafafa, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 z-10"
        style={{
          background: dark
            ? 'linear-gradient(to left, #09090b, transparent)'
            : 'linear-gradient(to left, #fafafa, transparent)',
        }}
      />

      <motion.div style={{ x }} className="flex items-center gap-3 w-max will-change-transform">
        {doubled.map((item, idx) => (
          <a
            key={`${item.title}-${idx}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors shrink-0 ${
              dark
                ? 'bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:border-indigo-500/50 hover:text-white'
                : 'bg-white border-zinc-200 text-zinc-700 hover:border-indigo-400 hover:text-zinc-950 shadow-2xs'
            }`}
          >
            <span className="text-base text-indigo-500">{item.node}</span>
            <span>{item.title}</span>
          </a>
        ))}
      </motion.div>
    </div>
  );
}

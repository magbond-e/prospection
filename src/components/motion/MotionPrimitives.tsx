import { useEffect, useRef, useState } from 'react';
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Révélation éditoriale mot par mot (ou ligne par ligne) avec masque de texte.
 */
export function RevealHeading({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  const words = text.trim().split(/\s+/);

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.68,
              delay: delay + idx * 0.045,
              ease: EDITORIAL_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function SectionHeader({
  number,
  eyebrow,
  heading,
  subtitle,
  className = '',
}: {
  number?: string;
  eyebrow: string;
  heading: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <div className="flex items-center gap-3 mb-4 text-xs uppercase tracking-[0.24em] text-accent font-medium">
        {number ? (
          <>
            <span className="font-heading text-sm italic">{number}</span>
            <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
          </>
        ) : null}
        <span>{eyebrow}</span>
      </div>
      <RevealHeading
        text={heading}
        as="h2"
        className="font-heading text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] leading-[1.08] text-fg"
      />
      {subtitle ? (
        <RevealBlock delay={0.12} y={14}>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </RevealBlock>
      ) : null}
    </div>
  );
}

/**
 * Bouton magnétique subtil sur desktop (désactivé sur mobile tactile et reduced motion).
 */
export function MagneticWrap({
  children,
  className = '',
  strength = 0.22,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Compteur animé déclenché à l'entrée dans le viewport.
 */
export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(reduced ? value : 0);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 0.9,
      ease: EDITORIAL_EASE,
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString('fr-FR')}
      {suffix}
    </span>
  );
}

/**
 * Curseur discret sur desktop (désactivé sur tactile et prefers-reduced-motion).
 */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 480, damping: 36 });
  const smoothY = useSpring(cursorY, { stiffness: 480, damping: 36 });

  useEffect(() => {
    if (reduced) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const isHoverTarget = Boolean(
        target?.closest('a, button, input, select, textarea, [role="tab"], [data-cursor="interactive"]'),
      );
      setInteractive(isHoverTarget);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, cursorX, cursorY]);

  if (!enabled || reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60 transition-[width,height,background-color,border-color] duration-200"
      style={{
        x: smoothX,
        y: smoothY,
        opacity: visible ? 1 : 0,
        width: interactive ? 38 : 20,
        height: interactive ? 38 : 20,
        backgroundColor: interactive ? 'rgb(var(--theme-accent) / 0.12)' : 'transparent',
      }}
    />
  );
}

/**
 * Rideau d'entrée court (< 1 s) affichant le nom du salon.
 * Désactivé si prefers-reduced-motion est actif.
 */
export function EntryLoader({ salonName }: { salonName: string }) {
  const reduced = useReducedMotion();
  const [show, setShow] = useState(!reduced);

  useEffect(() => {
    if (reduced) {
      setShow(false);
      return;
    }
    const timer = window.setTimeout(() => setShow(false), 780);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  if (reduced) return null;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: EDITORIAL_EASE } }}
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg px-6 text-center"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="font-heading text-3xl sm:text-4xl tracking-[-0.01em] text-fg"
          >
            {salonName}
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="mt-5 h-px w-36 origin-left bg-accent"
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}


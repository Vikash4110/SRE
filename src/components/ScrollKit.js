import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView, useReducedMotion, animate } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, MessageCircle } from 'lucide-react';

export const WHATSAPP = 'https://wa.me/918847518402?text=Hello%20Shree%20Radhe%20Engineers%2C%20I%20need%20a%20quotation.';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  return <motion.div style={{ scaleX }} className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-primary-500" />;
};

export const Reveal = ({ children, delay = 0, y = 36, className }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const Word = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return <motion.span style={{ opacity, y }} className="inline-block mr-[0.28em]">{children}</motion.span>;
};

export const ScrollWords = ({ text, className }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  if (reduce) return <p ref={ref} className={className}>{text}</p>;
  return <p ref={ref} className={className}>{words.map((w, i) => (
    <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>))}</p>;
};

export const Counter = ({ value, suffix = '+' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) { setDisplay(value); return undefined; }
    const c = animate(0, value, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setDisplay(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return <span ref={ref}>{display}{suffix}</span>;
};

export const Marquee = ({ items = ['Roxtec', 'Danfoss', 'Beck', 'Daspass', 'Biyar Rubbers', 'Indian Railways', 'Cable Sealing', 'Pressure Control'] }) => {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-secondary-800 bg-secondary-950 py-4" aria-hidden="true">
      <div className="sre-marquee flex w-max items-center gap-8 pr-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span key={`${half}-${i}`} className="flex items-center gap-8 whitespace-nowrap font-display text-lg font-bold uppercase tracking-wider text-gray-200">
                {item}<span className="h-2 w-2 rotate-45 bg-primary-500" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/* Parallax page hero matching homepage. lines: array, last line orange. */
export const PageHero = ({ eyebrow, lines, sub, children, image = '/vande_bharat_hd.jpg', tall = false }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  return (
    <section ref={ref} className={`relative overflow-hidden bg-secondary-950 text-white ${tall ? 'min-h-[92svh]' : 'min-h-[78svh]'}`}>
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: bgY, scale: bgScale }}>
        <img src={image} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-secondary-950/95 via-secondary-950/70 to-secondary-950/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary-950 via-transparent to-secondary-950/40" />
      <motion.div style={reduce ? undefined : { y: textY, opacity: fade }}
        className={`container-custom relative z-10 flex flex-col justify-center pb-24 pt-36 ${tall ? 'min-h-[92svh]' : 'min-h-[78svh]'}`}>
        <motion.p initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-primary-500" />{eyebrow}
        </motion.p>
        <h1 className="font-display text-[12vw] font-extrabold leading-[0.98] sm:text-7xl lg:text-8xl">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span className={`block ${i === lines.length - 1 ? 'text-primary-400' : ''}`}
                initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
            </span>
          ))}
        </h1>
        {sub && (
          <motion.p initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg">{sub}</motion.p>
        )}
        {children && (
          <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.9 }} className="mt-9">
            {children}
          </motion.div>
        )}
      </motion.div>
      <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-gray-300">
        Scroll
        <motion.span animate={reduce ? undefined : { y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ArrowDown className="h-4 w-4 text-primary-400" />
        </motion.span>
      </div>
    </section>
  );
};

export const BigCTA = ({ title = 'Have a tender, PO or requirement?', text = 'Send the product, quantity and delivery location — we will come back with a quotation. Fastest on WhatsApp.' }) => (
  <section className="relative overflow-hidden bg-primary-500 px-4 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
    <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/15 blur-3xl" />
    <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-secondary-950/20 blur-3xl" />
    <div className="container-custom relative text-center">
      <Reveal>
        <h2 className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-2xl text-primary-50">{text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={WHATSAPP} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-secondary-950 px-8 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-0.5">
            <MessageCircle className="h-5 w-5" /> WhatsApp: +91 88475-18402
          </a>
          <Link to="/quote" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-primary-700 shadow-xl transition hover:-translate-y-0.5">
            Request a Quote <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
        <p className="mt-6 text-sm text-primary-100">er.shreeradhe@gmail.com · Kapurthala, Punjab — 144601</p>
      </Reveal>
    </div>
  </section>
);

export const SectionHead = ({ eyebrow, title, sub, dark = false }) => (
  <Reveal className="mb-12 max-w-2xl">
    <p className="font-display text-sm font-bold uppercase tracking-[0.25em] text-primary-600">{eyebrow}</p>
    <h2 className={`mt-3 font-display text-4xl font-extrabold sm:text-5xl ${dark ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
    {sub && <p className={`mt-4 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>{sub}</p>}
  </Reveal>
);

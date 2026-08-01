import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  const circuitPaths = [
    'M60 110 H260 V188 H430 V96 H620',
    'M150 520 H320 V430 H500 V500 H710',
    'M760 150 H980 V250 H1140',
    'M840 560 H1010 V470 H1180',
    'M36 300 H180 V250 H350',
  ];
  const dataLabels = ['01', 'AI', 'ML', 'API', 'SOC', 'UAV', 'JS', 'PY'];

  return (
    <div className="ambient" aria-hidden="true">
      <div className="tech-grid" />
      <motion.div
        className="scan-beam"
        animate={{ y: ['-18vh', '118vh'] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
      />
      <svg className="circuit-board" viewBox="0 0 1200 700" preserveAspectRatio="none">
        <defs>
          <linearGradient id="circuitGlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(99,230,190,0)" />
            <stop offset="50%" stopColor="rgba(99,230,190,0.75)" />
            <stop offset="100%" stopColor="rgba(125,211,252,0)" />
          </linearGradient>
        </defs>
        {circuitPaths.map((path, index) => (
          <motion.path
            key={path}
            d={path}
            pathLength="1"
            className="circuit-path"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 0.8, 0.25] }}
            transition={{ duration: 4.6, delay: index * 0.45, repeat: Infinity, repeatDelay: 2.2 }}
          />
        ))}
      </svg>
      <div className="node-field">
        {Array.from({ length: 18 }).map((_, index) => (
          <span key={index} style={{ '--i': index }} />
        ))}
      </div>
      <div className="data-rain">
        {dataLabels.map((label, index) => (
          <span key={`${label}-${index}`} style={{ '--i': index }}>
            {label}
          </span>
        ))}
      </div>
      <div className="particle-field">
        {Array.from({ length: 34 }).map((_, index) => (
          <span key={index} style={{ '--i': index }} />
        ))}
      </div>
    </div>
  );
}

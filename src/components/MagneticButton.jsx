import { motion } from 'framer-motion';

export default function MagneticButton({ href, children, variant = 'primary', className = '', download, target }) {
  const classes = variant === 'primary' ? 'btn-primary' : variant === 'ghost' ? 'btn-ghost' : 'btn-icon';
  return (
    <motion.a
      href={href}
      download={download}
      target={target}
      rel={target === '_blank' ? 'noreferrer' : undefined}
      className={`${classes} ${className}`}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.a>
  );
}

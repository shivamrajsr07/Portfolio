import { motion } from 'framer-motion';
import { FiArrowDown, FiDownload, FiExternalLink, FiCpu, FiCode, FiZap } from 'react-icons/fi';
import { profile, roles, socialLinks, stats } from '../data/portfolio.js';
import MagneticButton from '../components/MagneticButton.jsx';
import { useEffect, useState } from 'react';

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState('');

  useEffect(() => {
    const role = roles[roleIndex];
    let index = 0;
    const typing = setInterval(() => {
      setText(role.slice(0, index + 1));
      index += 1;
      if (index === role.length) {
        clearInterval(typing);
        setTimeout(() => setRoleIndex((current) => (current + 1) % roles.length), 1300);
      }
    }, 62);
    return () => clearInterval(typing);
  }, [roleIndex]);

  return <span className="typing">{text}</span>;
}

export default function Hero() {
  const badgeMotion = {
    animate: { y: [0, -8, 0], rotate: [0, 1.5, 0] },
    transition: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-copy">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          Hello, I'm
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.65 }}
        >
          Shivam Raj
        </motion.h1>
        <motion.div
          className="role-line"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.65 }}
        >
          <TypingText />
        </motion.div>
        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.65 }}
        >
          Computer Science Engineering student building production-minded AI/ML, full-stack, and software systems
          projects for real-world problems.
        </motion.p>

        <motion.div className="hero-buttons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
          <MagneticButton href={profile.resume} download>
            <FiDownload /> Download Resume
          </MagneticButton>
          <MagneticButton href="#projects" variant="ghost">
            <FiArrowDown /> View Projects
          </MagneticButton>
        </motion.div>

        <motion.div className="social-row" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}>
          {socialLinks.map((link) => (
            <MagneticButton key={link.label} href={link.href} target="_blank" variant="icon" className="has-tooltip">
              <link.icon />
              <span>{link.label}</span>
              <FiExternalLink className="external" />
            </MagneticButton>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.92, y: 28, rotateX: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="profile-card"
          animate={{ y: [0, -12, 0], rotate: [0, 0.35, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          whileHover={{ y: -14, rotate: 0, transition: { duration: 0.28 } }}
        >
          <div className="avatar-orbit">
            <span className="orbit-ring orbit-ring-a" />
            <span className="orbit-ring orbit-ring-b" />
            <div className="avatar-core">
              <img src="/shivam-portrait.jpeg" alt="Shivam Raj" />
            </div>
          </div>
          <motion.div className="floating-badge badge-ai" {...badgeMotion}>
            <FiCpu /> AI/ML
          </motion.div>
          <motion.div
            className="floating-badge badge-code"
            animate={{ y: [0, 8, 0], rotate: [0, -1.4, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiCode /> Full Stack
          </motion.div>
          <motion.div
            className="floating-badge badge-build"
            animate={{ x: [0, 8, 0], y: [0, -5, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiZap /> Systems
          </motion.div>
          <div className="profile-lines">
            <span />
            <span />
            <span />
          </div>
          <div className="stat-grid">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { navItems, profile } from '../data/portfolio.js';
import useActiveSection from '../hooks/useActiveSection.js';

export default function Navbar({ theme, setTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ids = useMemo(() => navItems.map((item) => item[1]), []);
  const active = useActiveSection(ids);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className={`nav-wrap ${scrolled ? 'nav-scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Main navigation">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Go to top">
          <span>SR</span>
          <strong>Shivam Raj</strong>
        </button>

        <div className="nav-links">
          {navItems.map(([label, id]) => (
            <button key={id} onClick={() => goTo(id)} className={active === id ? 'active' : ''}>
              {label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <a className="resume-chip" href={profile.resume} download>
            Resume
          </a>
          <button
            className="icon-button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button className="icon-button mobile-only" onClick={() => setOpen(true)} aria-label="Open navigation">
            <FiMenu />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div
              className="mobile-panel"
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
            >
              <button className="icon-button close" onClick={() => setOpen(false)} aria-label="Close navigation">
                <FiX />
              </button>
              {navItems.map(([label, id]) => (
                <button key={id} onClick={() => goTo(id)} className={active === id ? 'active' : ''}>
                  {label}
                </button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

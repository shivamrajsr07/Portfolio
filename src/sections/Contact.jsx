import { FiMail, FiSend } from 'react-icons/fi';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { profile, socialLinks } from '../data/portfolio.js';

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let’s build something useful.">
      <div className="contact-grid">
        <Reveal className="glass-panel contact-copy">
          <h3>Open to software engineering and AI/ML conversations.</h3>
          <p>
            Reach out for internships, project collaborations, hackathon work, or roles involving full-stack products
            and intelligent systems.
          </p>
          <a href={`mailto:${profile.email}`} className="mail-link">
            <FiMail /> {profile.email}
          </a>
          <div className="contact-socials">
            {socialLinks.map((link) => (
              <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
                <link.icon /> {link.label}
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal className="contact-form" delay={0.1}>
          <form action={`mailto:${profile.email}`} method="post" encType="text/plain">
            <label>
              <span>Name</span>
              <input name="name" placeholder="Your name" required />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="5" placeholder="Tell me about the opportunity" required />
            </label>
            <button type="submit">
              <FiSend /> Send Message
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

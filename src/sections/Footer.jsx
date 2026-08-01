import { profile, socialLinks } from '../data/portfolio.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>Shivam Raj</strong>
        <span>Software Engineering • AI/ML • Full Stack</span>
      </div>
      <div>
        {socialLinks.map((link) => (
          <a href={link.href} target="_blank" rel="noreferrer" key={link.label} aria-label={link.label}>
            <link.icon />
          </a>
        ))}
        <a href={`mailto:${profile.email}`} aria-label="Email">
          @
        </a>
      </div>
    </footer>
  );
}

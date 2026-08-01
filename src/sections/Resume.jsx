import { FiDownload, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { profile } from '../data/portfolio.js';

export default function Resume() {
  return (
    <Section id="resume" eyebrow="Resume" title="A concise snapshot for recruiters and teams.">
      <Reveal className="resume-band">
        <div>
          <h3>Ready for Software Engineering and AI/ML opportunities.</h3>
          <p>
            Resume includes education, technical skills, featured projects, Airbounds internship, patent, hackathons,
            leadership roles, and community activities.
          </p>
          <div className="contact-mini">
            <span>
              <FiMapPin /> {profile.location}
            </span>
            <span>
              <FiMail /> {profile.email}
            </span>
            <span>
              <FiPhone /> {profile.phone}
            </span>
          </div>
        </div>
        <MagneticButton href={profile.resume} download>
          <FiDownload /> Download PDF
        </MagneticButton>
      </Reveal>
    </Section>
  );
}

import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { leadership } from '../data/portfolio.js';

export default function Leadership() {
  return (
    <Section id="leadership" eyebrow="Leadership & Activities" title="Ownership across communities, events, and outreach.">
      <div className="leadership-grid">
        {leadership.map((item, index) => (
          <Reveal className="leadership-card" key={item.title} delay={index * 0.04}>
            <div className="timeline-icon">
              <item.icon />
            </div>
            <div>
              <span>{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

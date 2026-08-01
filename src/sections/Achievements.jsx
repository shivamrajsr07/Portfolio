import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { achievements } from '../data/portfolio.js';

export default function Achievements() {
  return (
    <Section id="achievements" eyebrow="Achievements" title="Signals of initiative beyond coursework.">
      <div className="achievement-line">
        {achievements.map((item, index) => (
          <Reveal className="achievement-card" key={item.title} delay={index * 0.06}>
            <div className="timeline-icon">
              <item.icon />
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

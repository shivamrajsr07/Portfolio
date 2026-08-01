import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="A practical stack for shipping intelligent products.">
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <Reveal className="skill-card" key={skill.group} delay={index * 0.04}>
            <div className="skill-head">
              <skill.icon />
              <h3>{skill.group}</h3>
            </div>
            <div className="skill-tags">
              {skill.items.map((item) => (
                <span key={item.name}>
                  <item.icon /> {item.name}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

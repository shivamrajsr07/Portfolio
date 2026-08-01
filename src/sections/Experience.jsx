import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/portfolio.js';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Hands-on engineering in drone technology.">
      <div className="experience-timeline">
        {experience.map((job, index) => (
          <Reveal className="experience-card" key={job.company} delay={index * 0.08}>
            <div className="timeline-icon">
              <job.icon />
            </div>
            <div className="experience-content">
              <span>{job.period}</span>
              <h3>{job.role}</h3>
              <p>{job.company}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

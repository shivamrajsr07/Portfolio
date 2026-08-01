import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { education } from '../data/portfolio.js';

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineering breadth with an AI-first direction.">
      <div className="about-grid">
        <Reveal className="glass-panel about-copy">
          <p>
            Shivam Raj is a Computer Science Engineering student at CMR Institute of Technology, Bengaluru, with
            hands-on experience across machine learning, full-stack development, and software systems.
          </p>
          <p>
            His work spans AI-powered interview analysis, security operations dashboards, and agentic productivity
            systems, combining practical frontend execution with data-driven and backend problem solving.
          </p>
          <p>
            He is seeking Software Engineering and AI/ML opportunities where he can build production-grade
            applications, solve real-world problems, and contribute to high-impact engineering teams.
          </p>
        </Reveal>
        <Reveal className="timeline-card" delay={0.12}>
          {education.map((item) => (
            <div className="timeline-item" key={item.title}>
              <div className="timeline-icon">
                <item.icon />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
                <span>{item.meta}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

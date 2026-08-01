import { useMemo, useState } from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import { motion } from 'framer-motion';
import Section from '../components/Section.jsx';
import Reveal from '../components/Reveal.jsx';
import { projects, profile } from '../data/portfolio.js';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const filters = useMemo(() => ['All', ...new Set(projects.map((project) => project.category))], []);
  const visible = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  return (
    <Section id="projects" eyebrow="Featured Projects" title="Polished projects with AI, systems, and product thinking.">
      <div className="filter-row" role="tablist" aria-label="Project filters">
        {filters.map((item) => (
          <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>
            {item}
          </button>
        ))}
      </div>
      <motion.div className="projects-grid" layout>
        {visible.map((project, index) => (
          <Reveal className="project-card" key={project.title} delay={index * 0.07}>
            <div className={`project-media bg-gradient-to-br ${project.tone}`}>
              <project.icon />
              <span>{project.category}</span>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="impact">{project.impact}</p>
              <div className="tech-list">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="project-actions">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <FiGithub /> GitHub
                </a>
                <a href="#contact">
                  <FiExternalLink /> Live Demo
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </motion.div>
    </Section>
  );
}

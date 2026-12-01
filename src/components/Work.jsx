import { useState } from 'react';
import ProjectModal from './ProjectModal';
import MaskedTitle from './MaskedTitle';
import { projects } from '../data/portfolio';

export default function Work() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const activeProject = activeProjectIndex === null ? null : projects[activeProjectIndex];
  return (
    <section id="work" className="container work-page-section">
      <div className="gsap-reveal work-header"><MaskedTitle number="4." text="Featured Projects" /><div className="divider" /></div>
      <div className="work-grid">
        {projects.map((project, index) => <button type="button" key={project.title} className={`project-card hoverable gsap-work-card project-${index + 1}`} onClick={() => setActiveProjectIndex(index)} aria-label={`Open project: ${project.title}`}>
          <span className="project-preview-art" aria-hidden="true">{project.previewImage ? <img src={project.previewImage} alt="" className="project-card-image" loading="lazy" decoding="async" width={project.previewWidth} height={project.previewHeight} /> : <span className="preview-window"><i /><i /><i /><strong>{project.title}</strong><small>{project.previewLabel}</small></span>}</span>
          <span className="project-overlay" />
          <span className="project-info"><span className="font-mono project-category text-gray uppercase">{project.category}</span><span className="project-title text-glow uppercase">{project.title}</span>{project.status && <span className="project-status">{project.status}</span>}</span>
        </button>)}
      </div>
      <ProjectModal key={activeProjectIndex ?? 'closed'} open={activeProjectIndex !== null} onClose={() => setActiveProjectIndex(null)} project={activeProject} />
    </section>
  );
}

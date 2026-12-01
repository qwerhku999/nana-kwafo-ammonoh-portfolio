import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { startLenis, stopLenis } from '../hooks/useLenis';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function ProjectModal({ open, onClose, project }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const [activeTab, setActiveTab] = useState('overview');
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    stopLenis();
    const timeline = gsap.timeline();
    if (reducedMotion) {
      gsap.set([overlayRef.current, panelRef.current], { clearProps: 'all' });
    } else {
      timeline.fromTo(overlayRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
      timeline.fromTo(panelRef.current, { y: 24, autoAlpha: 0, scale: 0.98 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power3.out' }, '-=0.05');
    }
    panelRef.current?.querySelector('.project-modal-close')?.focus();
    const key = (event) => {
      if (event.key === 'Escape') onClose?.();
      if (event.key === 'Tab') {
        const items = panelRef.current?.querySelectorAll('button:not([disabled]):not([tabindex="-1"]), a[href]:not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])');
        if (!items?.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = previous; startLenis(); timeline.kill(); previouslyFocused?.focus?.(); };
  }, [open, onClose, reducedMotion]);
  if (!open || !project) return null;
  const links = [{ label: project.githubLabel || 'GitHub repository', href: project.githubUrl }, { label: 'Live website', href: project.liveDemoUrl }].filter((link) => link.href);
  const problem = project.problem || project.purpose;
  const features = Array.isArray(project.features) ? project.features.filter(Boolean) : [];
  const technologies = Array.isArray(project.techStack) ? project.techStack.filter(Boolean) : [];

  return createPortal(
    <div
      ref={overlayRef}
      className="project-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
      data-lenis-prevent="true"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <div ref={panelRef} className="project-modal-panel" data-lenis-prevent="true" tabIndex={-1}>
        <header className="project-modal-header">
          <div>
            <p className="project-modal-tag font-mono uppercase">{project.category}</p>
            <h2 className="project-modal-title text-glow-intense uppercase">{project.title}</h2>
            <p className="project-modal-subtitle text-gray">{project.tagline}</p>
          </div>
          <button className="project-modal-close hoverable" type="button" onClick={onClose} aria-label="Close project details">✕</button>
        </header>

        <nav
          className="project-modal-tab-bar font-mono"
          role="tablist"
          aria-label="Project case study tabs"
          onKeyDown={(event) => {
            if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
            event.preventDefault();
            const nextTab = event.key === 'Home'
              ? 'overview'
              : event.key === 'End'
                ? 'details'
                : activeTab === 'overview'
                  ? 'details'
                  : 'overview';
            setActiveTab(nextTab);
            document.getElementById(`project-${nextTab}-tab`)?.focus();
          }}
        >
          <button
            type="button"
            id="project-overview-tab"
            role="tab"
            aria-controls="project-overview"
            aria-selected={activeTab === 'overview'}
            tabIndex={activeTab === 'overview' ? 0 : -1}
            className={`project-modal-tab-btn hoverable ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            type="button"
            id="project-details-tab"
            role="tab"
            aria-controls="project-details"
            aria-selected={activeTab === 'details'}
            tabIndex={activeTab === 'details' ? 0 : -1}
            className={`project-modal-tab-btn hoverable ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Case study
          </button>
        </nav>

        {activeTab === 'overview' ? (
          <div id="project-overview" role="tabpanel" aria-labelledby="project-overview-tab" className="project-modal-body">
            <div className="project-modal-gallery">
              <div className="project-preview-art modal-preview">
                {project.previewImage ? (
                  <img
                    src={project.previewImage}
                    alt={project.previewAlt || `${project.title} project preview`}
                    className="project-modal-image"
                    width={project.previewWidth}
                    height={project.previewHeight}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="preview-window" role="img" aria-label={`Illustrative preview for ${project.title}`}>
                    <i /><i /><i />
                    <strong>{project.title}</strong>
                    <small>{project.previewLabel}</small>
                    <span className="preview-lines" />
                  </div>
                )}
                <span className="preview-caption font-mono">
                  {project.previewCaption || (project.previewImage ? 'Project screenshot' : 'ILLUSTRATIVE PREVIEW')}
                </span>
              </div>
            </div>

            <div className="project-modal-content">
              {project.description && (
                <section className="project-modal-section">
                  <h3 className="project-modal-section-title font-mono uppercase">Overview</h3>
                  <p className="project-modal-description text-gray">{project.description}</p>
                </section>
              )}
              {problem && (
                <section className="project-modal-section">
                  <h3 className="project-modal-section-title font-mono uppercase">
                    {project.problem ? 'Problem' : 'Purpose'}
                  </h3>
                  <p className="text-gray">{problem}</p>
                </section>
              )}
              {project.contribution && (
                <section className="project-modal-section">
                  <h3 className="project-modal-section-title font-mono uppercase">My contribution</h3>
                  <p className="text-gray">{project.contribution}</p>
                </section>
              )}
              {project.status && (
                <section className="project-modal-section">
                  <h3 className="project-modal-section-title font-mono uppercase">Current status</h3>
                  <p className="project-status">{project.status}</p>
                </section>
              )}
              {links.length > 0 && (
                <div className="project-modal-actions">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      className="project-modal-action-btn hoverable font-mono uppercase"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div id="project-details" role="tabpanel" aria-labelledby="project-details-tab" className="project-modal-architecture-body">
            {features.length > 0 && (
              <section className="project-modal-section">
                <h3 className="project-modal-section-title font-mono uppercase">Key features</h3>
                <ul className="project-modal-list">
                  {features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </section>
            )}
            <section className="project-modal-section">
              <h3 className="project-modal-section-title font-mono uppercase">Technologies</h3>
              <div className="project-modal-pills">
                {technologies.length > 0
                  ? technologies.map((technology) => <span className="project-modal-pill" key={technology}>{technology}</span>)
                  : <span className="text-gray">To be confirmed</span>}
              </div>
            </section>
            {project.architecture && (
              <section className="project-modal-section">
                <h3 className="project-modal-section-title font-mono uppercase">Architecture</h3>
                <p className="text-gray">{project.architecture}</p>
              </section>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

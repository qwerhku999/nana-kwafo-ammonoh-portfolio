import { useState } from 'react';
import MaskedTitle from './MaskedTitle';
import { WebArchitectureCanvas } from './TimelineVisualizers';
import { portfolio } from '../data/portfolio';

const journey = [
  { label: 'ACADEMIC BACKGROUND', title: portfolio.education.institution, date: portfolio.education.graduation, summary: portfolio.education.degree, points: ['Information technology', 'Software development'] },
  { label: 'IT INTERNSHIP', title: portfolio.experience.company, date: portfolio.experience.dates, summary: `${portfolio.experience.role} · Main project: ${portfolio.experience.project}.`, points: ['Website redevelopment', 'Practical IT experience'] }
];

export default function Timeline() {
  const [active, setActive] = useState(0);
  const item = journey[active];
  return (
    <section className="container timeline-section" id="experience">
      <div className="gsap-reveal"><MaskedTitle number="2." text="Engineering Journey" /><div className="divider" /></div>
      <div className="timeline-navigation font-mono" aria-label="Journey stages">
        {journey.map((stage, index) => <button type="button" key={stage.label} onClick={() => setActive(index)} aria-pressed={active === index} className={`timeline-jump-pill hoverable ${active === index ? 'is-active' : ''}`}>{`0${index + 1}`}</button>)}
      </div>
      <div className="timeline-stage-wrapper">
        <button type="button" className="timeline-side-arrow timeline-arrow-prev hoverable font-mono" onClick={() => setActive((active + journey.length - 1) % journey.length)} aria-label="Previous stage">‹</button>
        <article className="timeline-stage-card hoverable" aria-live="polite">
          <div className="timeline-narrative-pane">
            <div className="stage-topbar font-mono"><span className="stage-badge uppercase">{item.label}</span><span className="stage-date uppercase">{item.date}</span></div>
            <div className="stage-title-wrap"><h3 className="stage-title uppercase text-glow">{item.title}</h3><div className="stage-headline font-mono text-gray uppercase">{active === 0 ? 'Academic background' : 'Professional experience'}</div></div>
            <p className="stage-summary text-gray">{item.summary}</p>
            <ul className="stage-tech-pills font-mono">{item.points.map(point => <li className="stage-pill" key={point}>{point}</li>)}</ul>
          </div>
          <div className="timeline-simulation-pane"><div className="terminal-canvas-wrapper"><WebArchitectureCanvas isActive /></div></div>
        </article>
        <button type="button" className="timeline-side-arrow timeline-arrow-next hoverable font-mono" onClick={() => setActive((active + 1) % journey.length)} aria-label="Next stage">›</button>
      </div>
      <div className="timeline-pagination font-mono" aria-live="polite">0{active + 1} / 0{journey.length}</div>
    </section>
  );
}

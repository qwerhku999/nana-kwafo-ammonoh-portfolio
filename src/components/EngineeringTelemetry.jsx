import { portfolio } from '../data/portfolio';

export default function EngineeringTelemetry() {
  return (
    <div className="telemetry-command-deck gsap-reveal font-mono">
      <div className="telemetry-header"><div className="telemetry-header-left"><span className="telemetry-live-dot" /><span className="telemetry-hud-tag">Engineering journey</span></div><span className="telemetry-hud-status">Education & experience</span></div>
      <div className="telemetry-grid journey-grid">
        <article className="telemetry-card hoverable"><span className="card-badge">ACADEMIC BACKGROUND</span><h3 className="telemetry-card-title">{portfolio.education.institution}</h3><p className="telemetry-card-text text-gray">{portfolio.education.degree} · {portfolio.education.graduation}</p></article>
        <article className="telemetry-card hoverable"><span className="card-badge">IT INTERNSHIP</span><h3 className="telemetry-card-title">{portfolio.experience.company}</h3><p className="telemetry-card-text text-gray">{portfolio.experience.role} · {portfolio.experience.dates}</p><p className="telemetry-card-text text-gray">Main project: {portfolio.experience.project}.</p></article>
      </div>
    </div>
  );
}

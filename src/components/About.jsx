import EngineeringTelemetry from './EngineeringTelemetry';
import Timeline from './Timeline';
import MaskedTitle from './MaskedTitle';
import { portfolio, services } from '../data/portfolio';

export default function About() {
  return (
    <div className="about-page-wrapper">
      <section id="about" className="container about-intro-section">
        <div className="about-grid">
          <div className="gsap-reveal">
            <MaskedTitle number="1." text="About Me" />
            <div className="divider" />
            {portfolio.biography.map((paragraph) => <p className="text-gray about-text" key={paragraph}>{paragraph}</p>)}
            <p className="text-gray about-text">I’m pursuing a {portfolio.education.degree} at {portfolio.education.institution}, with graduation expected in 2027.</p>
            <div className="font-mono text-gray skill-list text-sm">
              <p>Website and application development</p>
              <p>Business-focused digital solutions</p>
              <p>Database-driven systems</p>
            </div>
          </div>
          <div className="abstract-box hoverable gsap-reveal about-summary-card">
            <img src={portfolio.profilePhoto} alt={portfolio.name} className="about-summary-photo" width="608" height="1281" loading="lazy" decoding="async" />
          </div>
        </div>
        <EngineeringTelemetry />
      </section>
      <Timeline />
      <section className="container services-section" id="services">
        <div className="gsap-reveal"><MaskedTitle number="3." text="Services" /><div className="divider" /></div>
        <div className="services-grid">
          {services.map((service, index) => <article className="service-card gsap-reveal" key={service}><span className="font-mono text-gray">0{index + 1}</span><h3>{service}</h3></article>)}
        </div>
      </section>
    </div>
  );
}

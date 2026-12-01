import HeroGlobeButton from './HeroGlobeButton';
import { Link } from 'react-router-dom';
import { portfolio } from '../data/portfolio';

export default function Hero() {
  return (
    <header className="container hero-container">
      <p className="hero-elem hero-subtitle font-mono uppercase">{portfolio.name}</p>
      <p className="hero-elem hero-role font-mono uppercase">{portfolio.title}</p>
      <p className="hero-elem hero-intro text-gray">{portfolio.intro}</p>
      <h1 className="hero-elem hero-title-1 uppercase text-glow-intense glitch-wrapper" data-text="FULL-STACK">
        FULL-STACK
      </h1>
      <h1 className="hero-elem hero-title-2 uppercase">DEVELOPER</h1>
      
      <div className="hero-elem hero-globe-wrapper">
        <HeroGlobeButton />
      </div>
      <div className="hero-elem hero-actions">
        <Link className="primary-btn" to="/work">Explore projects</Link>
        <Link className="secondary-btn" to="/contact">Get in touch</Link>
      </div>
    </header>
  );
}

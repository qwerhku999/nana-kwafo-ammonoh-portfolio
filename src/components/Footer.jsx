import useTextScramble from '../hooks/useTextScramble';
import { portfolio } from '../data/portfolio';

function ScrambleLink({ href, children, className, ...props }) {
  const { displayText, onMouseEnter, onMouseLeave } = useTextScramble(children);
  return (
    <a 
      href={href} 
      className={className}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {displayText}
    </a>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner font-mono text-gray">
        <p>© {new Date().getFullYear()} {portfolio.name}</p>
        <div className="social-links uppercase">
          {portfolio.github && <ScrambleLink href={portfolio.github} className="hoverable" target="_blank" rel="noopener noreferrer">Github</ScrambleLink>}
          {portfolio.linkedin && <ScrambleLink href={portfolio.linkedin} className="hoverable" target="_blank" rel="noopener noreferrer">LinkedIn</ScrambleLink>}
          {portfolio.whatsapp && <ScrambleLink href={portfolio.whatsapp} className="hoverable" target="_blank" rel="noopener noreferrer">WhatsApp</ScrambleLink>}
        </div>
      </div>
    </footer>
  );
}


import { useState, useEffect, useRef, useCallback } from 'react';
import { useAudio } from '../hooks/useAudio';
import MaskedTitle from './MaskedTitle';
import { skillGroups } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const categories = skillGroups.map((group, index) => ({
  id: `0${index + 1}`,
  tag: 'TECHNICAL SKILLS',
  title: group.title,
  summary: group.skills.length ? `${group.title} technologies used in the listed projects.` : 'Details to be confirmed.',
  telemetry: group.skills.length ? 'Project experience' : 'To be confirmed',
  skills: group.skills.length ? group.skills : ['To be confirmed']
}));

export default function Skills() {
  const reducedMotion = useReducedMotion();
  const { playHoverSound, playClickSound } = useAudio();
  const carouselStageRef = useRef(null);
  const cardRefs = useRef([]);

  const [rotationAngle, setRotationAngle] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const angleRef = useRef(0);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const lastActiveIndexRef = useRef(0);

  const totalCards = categories.length;
  const angleStep = 360 / totalCards; // 60 degrees between each card

  const updateCarouselLayout = useCallback((angle) => {
    let closestIdx = 0;
    let minDiff = Infinity;

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      let diffDeg = ((index * angleStep - angle) % 360 + 360) % 360;
      if (diffDeg > 180) diffDeg -= 360;
      const rad = (diffDeg * Math.PI) / 180;
      const sinVal = Math.sin(rad);
      const cosVal = Math.cos(rad);
      const depthFactor = (cosVal + 1) / 2;
      const backFactor = depthFactor < 0.5 ? (0.5 - depthFactor) / 0.5 : 0;
      card.style.setProperty('--card-sin', sinVal);
      card.style.setProperty('--card-cos', cosVal);
      card.style.setProperty('--card-rotate-y', `${-diffDeg * 0.85}deg`);
      card.style.setProperty('--depth-scale', 0.64 + depthFactor * 0.41);
      card.style.setProperty('--depth-opacity', 1 - backFactor * 0.65);
      card.style.setProperty('--depth-blur', backFactor > 0 ? `blur(${(backFactor * 4).toFixed(1)}px)` : 'none');
      card.style.zIndex = String(Math.round(depthFactor * 100));
      const activeDiff = Math.min(Math.abs(diffDeg), 360 - Math.abs(diffDeg));
      if (activeDiff < minDiff) {
        minDiff = activeDiff;
        closestIdx = index;
      }
    });

    cardRefs.current.forEach((card, index) => {
      if (!card) return;
      const active = index === closestIdx;
      card.classList.toggle('active-front', active);
      card.setAttribute('aria-pressed', String(active));
    });

    if (closestIdx !== lastActiveIndexRef.current) {
      lastActiveIndexRef.current = closestIdx;
      setRotationAngle(angle);
      setActiveCardIndex(closestIdx);
    }
  }, [angleStep]);

  // Keep refs in sync
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // Continuous auto-run animation loop
  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    let animId = null;
    let isVisible = false;
    let lastTime = performance.now();

    const loop = (currentTime) => {
      animId = null;
      if (document.hidden || !isVisible) return;
      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      if (!isPausedRef.current && !isDraggingRef.current) {
        // Continuous running speed: ~20 degrees per second (smooth, lively ~18s full ring cycle)
        angleRef.current = (angleRef.current + delta * 20) % 360;
        updateCarouselLayout(angleRef.current);
      }

      animId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!document.hidden && isVisible && animId === null) {
        lastTime = performance.now();
        animId = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      if (animId !== null) cancelAnimationFrame(animId);
      animId = null;
    };
    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) start();
      else stop();
    });
    if (observer && carouselStageRef.current) observer.observe(carouselStageRef.current);
    else isVisible = true;
    start();
    const handleVisibilityChange = () => document.hidden ? stop() : start();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reducedMotion, updateCarouselLayout]);

  // Rotate to specific card on click or nav button
  const rotateToCard = useCallback((index) => {
    playClickSound();
    const target = index * angleStep;
    angleRef.current = target;
    updateCarouselLayout(target);
  }, [angleStep, playClickSound, updateCarouselLayout]);

  // Interactive Drag / Swipe controls
  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startAngleRef.current = angleRef.current;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const clientX = e.clientX;
    const deltaX = clientX - startXRef.current;
    angleRef.current = (startAngleRef.current - deltaX * 0.32 + 3600) % 360;
    updateCarouselLayout(angleRef.current);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Wheel interaction: scroll wheel rotates the 360 cylinder
  const handleWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault();
      const delta = e.deltaX !== 0 ? e.deltaX : e.deltaY;
      angleRef.current = (angleRef.current + delta * 0.2 + 3600) % 360;
      updateCarouselLayout(angleRef.current);
    }
  };

  return (
    <section id="skills" className="skills-page-section">
      {/* Header */}
      <div className="container gsap-reveal skills-header">
        <MaskedTitle number="3." text="Core Capabilities" />
        <div className="divider" />
      </div>

      {/* 360-Degree Cylindrical Orbital Stage */}
      <div
        className="skills-orbital-viewport"
        ref={carouselStageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
        role="region"
        aria-label="360 Degree Skills Carousel"
      >
        {/* Real Ring Mechanical / Holographic Tracks */}
        <div className="orbital-ambient-halo" />
        <div className="orbital-core-ring ring-top" />
        <div className="orbital-core-ring ring-mid" />

        <div className="skills-cylinder-stage">
          {categories.map((cat, index) => {
            // Angle in degrees relative to front
            const cardBaseAngle = index * angleStep;
            // Signed angle offset relative to 0 (-180 to +180)
            let diffDeg = ((cardBaseAngle - rotationAngle) % 360 + 360) % 360;
            if (diffDeg > 180) diffDeg -= 360;

            const rad = (diffDeg * Math.PI) / 180;
            const sinVal = Math.sin(rad);
            const cosVal = Math.cos(rad);

            // Normalized depth: 1.0 = absolute front, 0.0 = absolute back
            const depthFactor = (cosVal + 1) / 2;

            // Scale: Front is large (1.05x), shrinking smoothly towards sides & back (0.64x)
            const scale = 0.64 + depthFactor * 0.41;

            // Clarity & Depth Sorting:
            // Front cards (depthFactor >= 0.5) are 100% crystal clear with zero blur and full opacity
            // Back cards (depthFactor < 0.5) smoothly blur and dim into the background
            let blurAmount = 0;
            let opacity = 1;
            if (depthFactor < 0.5) {
              const backFactor = (0.5 - depthFactor) / 0.5; // 0.0 (sides) to 1.0 (deep back)
              blurAmount = backFactor * 4; // 0px to 4px blur only behind the ring
              opacity = 1 - backFactor * 0.65; // 1.0 down to 0.35 at deep back
            }

            // Z-Index: strictly sorted by depth
            const zIndex = Math.round(depthFactor * 100);

            // True curved 3D ring bend:
            // Tangent rotation along cylinder perimeter
            const rotateYDeg = -diffDeg * 0.85;

            const isFrontActive = index === activeCardIndex;

            return (
              <div
                key={cat.id}
                ref={(element) => { cardRefs.current[index] = element; }}
                className={`skill-orbital-card hoverable ${isFrontActive ? 'active-front' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`Show ${cat.title} skills`}
                aria-pressed={isFrontActive}
                style={{
                  '--card-sin': sinVal,
                  '--card-cos': cosVal,
                  '--card-rotate-y': `${rotateYDeg}deg`,
                  '--depth-scale': scale,
                  '--depth-opacity': opacity,
                  '--depth-blur': blurAmount > 0 ? `blur(${blurAmount.toFixed(1)}px)` : 'none',
                  zIndex
                }}
                onClick={() => rotateToCard(index)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    rotateToCard(index);
                  }
                }}
                onFocus={() => setIsPaused(true)}
                onBlur={() => setIsPaused(false)}
                onMouseEnter={() => {
                  setIsPaused(true);
                  playHoverSound();
                }}
                onMouseLeave={() => {
                  setIsPaused(false);
                }}
              >
                <div className="orbital-card-inner">
                  {/* Top Bar: Code Index & Tag */}
                  <div className="orbital-card-top font-mono">
                    <span className="skill-id-badge">{cat.id}</span>
                    <span className="skill-tag uppercase">{cat.tag}</span>
                  </div>

                  {/* Title & Core Summary */}
                  <h3 className="skill-card-title uppercase text-glow">{cat.title}</h3>
                  <p className="skill-card-summary text-gray">{cat.summary}</p>

                  {/* Live Running Telemetry Meter */}
                  <div className="orbital-telemetry-badge font-mono">
                    <span className="telemetry-icon">⚡</span>
                    <span className="telemetry-text">{cat.telemetry}</span>
                  </div>

                  {/* Skill Chips List */}
                  <ul className="skill-list font-mono">
                    {cat.skills.map((s) => (
                      <li key={s} className="skill-pill">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Orbit Floor Ambient Scanner Ring */}
        <div className="orbital-floor-grid" />
      </div>
    </section>
  );
}


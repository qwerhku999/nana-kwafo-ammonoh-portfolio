import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

// A lightweight, project-neutral illustration used beside the education and
// internship timeline. It does not imply a specific stack or project outcome.
export function WebArchitectureCanvas({ isActive = true }) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const activeRef = useRef(isActive);
  const visibleRef = useRef(false);

  useEffect(() => { activeRef.current = isActive; }, [isActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !parent || !context) return undefined;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let elapsed = 0;
    const nodes = [
      { label: 'NEED', x: 0.18 },
      { label: 'SOFTWARE', x: 0.5 },
      { label: 'SOLUTION', x: 0.82 }
    ];

    const resize = () => {
      width = parent.clientWidth || 380;
      height = parent.clientHeight || 280;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      nodes.forEach((node, index) => {
        const x = node.x * width;
        const y = height * 0.48 + (reducedMotion ? 0 : Math.sin(elapsed + index) * 7);
        if (index < nodes.length - 1) {
          const next = nodes[index + 1];
          context.beginPath();
          context.moveTo(x + 42, y);
          context.lineTo(next.x * width - 42, height * 0.48 + (reducedMotion ? 0 : Math.sin(elapsed + index + 1) * 7));
          context.strokeStyle = 'rgba(167, 139, 250, .65)';
          context.lineWidth = 1;
          context.stroke();
        }
        context.beginPath();
        context.roundRect(x - 42, y - 18, 84, 36, 8);
        context.fillStyle = 'rgba(14, 14, 24, .94)';
        context.fill();
        context.strokeStyle = index === 1 ? 'rgba(103, 232, 249, .72)' : 'rgba(255, 255, 255, .24)';
        context.stroke();
        context.fillStyle = '#e9e4ff';
        context.font = '700 9px "Space Mono", monospace';
        context.fillText(node.label, x, y);
      });
      context.fillStyle = 'rgba(255, 255, 255, .5)';
      context.font = '9px "Space Mono", monospace';
      context.fillText('IDEA  →  IMPLEMENTATION  →  IMPACT', width / 2, height - 24);
    };

    const animate = () => {
      animationFrameId = null;
      if (!activeRef.current || !visibleRef.current || reducedMotion || document.hidden) return;
      elapsed += 0.018;
      draw();
      animationFrameId = requestAnimationFrame(animate);
    };

    const start = () => {
      if (activeRef.current && visibleRef.current && !reducedMotion && !document.hidden && animationFrameId === null) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };
    const stop = () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(parent);
    const visibilityObserver = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      if (visibleRef.current) start();
      else stop();
    }, { threshold: 0.05 });
    if (visibilityObserver) visibilityObserver.observe(canvas);
    else visibleRef.current = true;
    start();
    const handleVisibilityChange = () => document.hidden ? stop() : start();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stop();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
      visibilityObserver?.disconnect();
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} className="quantum-visualizer-canvas" aria-label="Illustration of turning a need into a software solution" />;
}

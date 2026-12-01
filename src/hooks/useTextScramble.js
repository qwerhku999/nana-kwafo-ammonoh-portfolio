import { useState, useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from './useReducedMotion';

export default function useTextScramble(originalText, speed = 30) {
  const [displayText, setDisplayText] = useState(originalText);
  const intervalRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const chars = '01XYZ_#$+-*[]{}/\\';

  const trigger = useCallback(() => {
    if (reducedMotion) {
      setDisplayText(originalText);
      return;
    }
    let iteration = 0;
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        originalText
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '.') return char;
            if (index < iteration) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= originalText.length) {
        clearInterval(intervalRef.current);
      }

      iteration += 1 / 2;
    }, speed);
  }, [originalText, speed, chars, reducedMotion]);

  const onMouseEnter = useCallback(() => {
    trigger();
  }, [trigger]);

  const onMouseLeave = useCallback(() => {
    clearInterval(intervalRef.current);
    setDisplayText(originalText);
  }, [originalText]);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    if (reducedMotion) clearInterval(intervalRef.current);
  }, [reducedMotion]);

  return {
    displayText: reducedMotion ? originalText : displayText,
    onMouseEnter,
    onMouseLeave,
  };
}

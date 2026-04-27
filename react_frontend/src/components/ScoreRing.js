import React, { useEffect, useRef } from 'react';
import './ScoreRing.css';

export default function ScoreRing({ points = 4847, level = 2 }) {
  const ringRef = useRef(null);
  const scoreRef = useRef(null);

  useEffect(() => {
    // Animate ring
    if (ringRef.current) {
      const circumference = 2 * Math.PI * 108;
      const progress = 0.72;
      ringRef.current.style.strokeDasharray = circumference;
      ringRef.current.style.strokeDashoffset = circumference;

      setTimeout(() => {
        ringRef.current.style.strokeDashoffset = circumference * (1 - progress);
      }, 300);
    }

    // Animate counter
    if (scoreRef.current) {
      const startTime = performance.now();
      const duration = 1600;

      const update = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(0 + (points - 0) * eased);
        scoreRef.current.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      };

      setTimeout(() => requestAnimationFrame(update), 400);
    }
  }, [points]);

  return (
    <section className="performance">
      <div className="score-ring-wrapper">
        <div className="score-ring">
          <svg className="ring-svg" viewBox="0 0 240 240">
            <circle className="ring-track" cx="120" cy="120" r="108" />
            <circle className="ring-fill" cx="120" cy="120" r="108" ref={ringRef} />
          </svg>
          <div className="score-content">
            <span className="score-label">TOTAL POINTS</span>
            <span className="score-value" ref={scoreRef}>0</span>
          </div>
        </div>

        <div className="connector-line"></div>

        <div className="level-badge">
          <span className="level-label">LEVEL</span>
          <span className="level-value">{level}</span>
        </div>
      </div>
    </section>
  );
}

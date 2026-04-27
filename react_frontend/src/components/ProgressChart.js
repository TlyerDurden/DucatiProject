import React, { useEffect, useRef } from 'react';
import './ProgressChart.css';

export default function ProgressChart() {
  const canvasRef = useRef(null);
  const tooltipRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const wrapper = canvas.parentElement;
    const dpr = window.devicePixelRatio || 1;

    function draw() {
      const rect = wrapper.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;

      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';

      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      const data = [
        { x: 0.00, y: 68 },
        { x: 0.08, y: 72 },
        { x: 0.15, y: 65 },
        { x: 0.22, y: 78 },
        { x: 0.30, y: 85 },
        { x: 0.38, y: 82 },
        { x: 0.45, y: 90 },
        { x: 0.52, y: 88 },
        { x: 0.58, y: 93 },
        { x: 0.65, y: 87 },
        { x: 0.72, y: 91 },
        { x: 0.75, y: 93 },
        { x: 0.80, y: 89 },
        { x: 0.88, y: 85 },
        { x: 0.94, y: 88 },
        { x: 1.00, y: 82 },
      ];

      const padTop = 10;
      const padBottom = 10;
      const minY = 50;
      const maxY = 100;

      function toCanvasX(frac) {
        return frac * W;
      }

      function toCanvasY(pct) {
        return padTop + ((maxY - pct) / (maxY - minY)) * (H - padTop - padBottom);
      }

      const points = data.map(d => ({
        x: toCanvasX(d.x),
        y: toCanvasY(d.y),
      }));

      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(225, 6, 0, 0.25)');
      grad.addColorStop(0.6, 'rgba(225, 6, 0, 0.05)');
      grad.addColorStop(1, 'rgba(225, 6, 0, 0)');

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      for (let i = 1; i < points.length; i++) {
        const xc = (points[i].x + points[i - 1].x) / 2;
        const yc = (points[i].y + points[i - 1].y) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
      }

      const last = points[points.length - 1];
      ctx.quadraticCurveTo(
        points[points.length - 2].x,
        points[points.length - 2].y,
        last.x,
        last.y
      );

      ctx.strokeStyle = 'rgba(225, 6, 0, 0.9)';
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 16;
      ctx.shadowColor = 'rgba(225, 6, 0, 0.5)';
      ctx.stroke();

      ctx.shadowBlur = 0;
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      ctx.shadowBlur = 0;
      const steps = 6;
      for (let i = 0; i <= steps; i++) {
        const y = padTop + (i / steps) * (H - padTop - padBottom);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
    }

    draw();

    setTimeout(() => {
      if (tooltipRef.current) tooltipRef.current.classList.add('visible');
      if (markerRef.current) markerRef.current.classList.add('visible');
    }, 1200);

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(draw, 100);
    });

    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <section className="chart-section">
      <div className="chart-wrapper">
        <div className="y-axis">
          <span>100</span>
          <span>90</span>
          <span>80</span>
          <span>70</span>
          <span>60</span>
          <span>50</span>
        </div>
        <div className="chart-area">
          <canvas ref={canvasRef} id="graph"></canvas>
          <div className="chart-tooltip" ref={tooltipRef}>
            <span className="tooltip-val">93%</span>
          </div>
          <div className="chart-marker" ref={markerRef}></div>
        </div>
      </div>
    </section>
  );
}

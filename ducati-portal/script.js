/* ══════════════════════════════════════════════════
   DUCATI ACADEMY DASHBOARD — SCRIPTS
   ══════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

  // ─── TAB TOGGLE ───
  initToggle();

  // ─── NAV LINKS ───
  initNavLinks();

  // ─── SCORE RING ANIMATION ───
  animateScoreRing();

  // ─── SCORE COUNTER ───
  animateCounter("score-value", 0, 4847, 1600);

  // ─── CHART ───
  initChart();
});


/* ── TAB TOGGLE ─────────────────────────────────── */
function initToggle() {
  const toggle = document.getElementById("tab-toggle");
  const items = toggle.querySelectorAll(".toggle-item");
  const bg = document.getElementById("toggle-bg");

  function moveBg(el) {
    bg.style.left = el.offsetLeft + "px";
    bg.style.width = el.offsetWidth + "px";
  }

  // Set initial position
  const activeTab = toggle.querySelector(".toggle-item.active");
  if (activeTab) {
    // Allow DOM to settle before positioning
    requestAnimationFrame(() => moveBg(activeTab));
  }

  items.forEach(item => {
    item.addEventListener("click", () => {
      items.forEach(i => i.classList.remove("active"));
      item.classList.add("active");
      moveBg(item);
    });
  });

  // Re-position on resize
  window.addEventListener("resize", () => {
    const current = toggle.querySelector(".toggle-item.active");
    if (current) moveBg(current);
  });
}


/* ── NAV LINKS ──────────────────────────────────── */
function initNavLinks() {
  const links = document.querySelectorAll(".nav-link");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}


/* ── SCORE RING ─────────────────────────────────── */
function animateScoreRing() {
  const ring = document.getElementById("ring-fill");
  if (!ring) return;

  const circumference = 2 * Math.PI * 108; // r = 108
  const progress = 0.72; // 72% fill — visual arc

  // Start fully hidden
  ring.style.strokeDasharray = circumference;
  ring.style.strokeDashoffset = circumference;

  // Animate after a brief pause
  requestAnimationFrame(() => {
    setTimeout(() => {
      ring.style.strokeDashoffset = circumference * (1 - progress);
    }, 300);
  });
}


/* ── COUNTER ANIMATION ──────────────────────────── */
function animateCounter(elementId, start, end, duration) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(start + (end - start) * eased);

    el.textContent = current.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  // Start after a small delay
  setTimeout(() => requestAnimationFrame(update), 400);
}


/* ── CHART ──────────────────────────────────────── */
function initChart() {
  const canvas = document.getElementById("graph");
  if (!canvas) return;

  const wrapper = canvas.parentElement;
  const dpr = window.devicePixelRatio || 1;

  function draw() {
    const rect = wrapper.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;

    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";

    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    // Data points (x as fraction 0–1, y as percentage 50–100)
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

    // ── Gradient fill under line ──
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "rgba(225, 6, 0, 0.25)");
    grad.addColorStop(0.6, "rgba(225, 6, 0, 0.05)");
    grad.addColorStop(1, "rgba(225, 6, 0, 0)");

    // Build smooth curve
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < points.length; i++) {
      const xc = (points[i].x + points[i - 1].x) / 2;
      const yc = (points[i].y + points[i - 1].y) / 2;
      ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
    }
    // Finish to last point
    const last = points[points.length - 1];
    ctx.quadraticCurveTo(
      points[points.length - 2].x,
      points[points.length - 2].y,
      last.x,
      last.y
    );

    // Stroke
    ctx.strokeStyle = "rgba(225, 6, 0, 0.9)";
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 16;
    ctx.shadowColor = "rgba(225, 6, 0, 0.5)";
    ctx.stroke();

    // Fill area
    ctx.shadowBlur = 0;
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // ── Grid lines overlay ──
    ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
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

  // Show tooltip & marker after animation
  setTimeout(() => {
    const tooltip = document.getElementById("chart-tooltip");
    const marker = document.getElementById("chart-marker");
    if (tooltip) tooltip.classList.add("visible");
    if (marker) marker.classList.add("visible");
  }, 1200);

  // Redraw on resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(draw, 100);
  });
}
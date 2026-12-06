import React, { useEffect, useRef } from 'react';
import { SEASON_META } from '../utils/seasonEffectHelper';

const PARTICLE_COUNTS = {
  winter: 48,
  spring: 28,
  summer: 26,
  autumn: 24,
};

function createParticle(effect, width, height, randomY = true) {
  const y = randomY ? Math.random() * height : effect === 'summer' ? height + 10 : -14;
  if (effect === 'winter') {
    const depth = 0.4 + Math.random() * 0.9;
    return {
      x: Math.random() * width,
      y,
      r: 1.4 + depth * 2.6,
      vy: 0.28 + depth * 0.5,
      vx: (Math.random() - 0.5) * 0.24,
      phase: Math.random() * Math.PI * 2,
      sway: 0.2 + Math.random() * 0.35,
      alpha: 0.38 + Math.random() * 0.5,
      crystal: Math.random() < 0.22,
      rot: Math.random() * Math.PI,
      vRot: (Math.random() - 0.5) * 0.012,
    };
  }
  if (effect === 'spring') {
    const colors = ['#fbcfe8', '#f9a8d4', '#fda4af', '#fce7f3'];
    return {
      x: Math.random() * width,
      y,
      size: 4 + Math.random() * 4.5,
      vy: 0.38 + Math.random() * 0.45,
      vx: 0.14 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
      sway: 0.45 + Math.random() * 0.45,
      alpha: 0.55 + Math.random() * 0.35,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.022,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }
  if (effect === 'summer') {
    const colors = ['#fde047', '#6ee7b7', '#bae6fd'];
    return {
      x: Math.random() * width,
      y,
      r: 1.8 + Math.random() * 2.6,
      vy: -(0.22 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.3,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.025 + Math.random() * 0.035,
      alpha: 0.35 + Math.random() * 0.55,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  }
  // autumn
  const leafColors = ['#f59e0b', '#ea580c', '#d97706', '#fbbf24', '#dc2626'];
  return {
    x: Math.random() * width,
    y,
    size: 5 + Math.random() * 4.5,
    vy: 0.6 + Math.random() * 0.7,
    vx: (Math.random() - 0.35) * 0.55,
    phase: Math.random() * Math.PI * 2,
    sway: 0.75 + Math.random() * 0.65,
    alpha: 0.55 + Math.random() * 0.35,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.035,
    color: leafColors[Math.floor(Math.random() * leafColors.length)],
  };
}

function drawSnowCrystal(ctx, p, isLight) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.strokeStyle = isLight
    ? `rgba(100, 145, 205, ${p.alpha * 0.9})`
    : `rgba(240, 249, 255, ${p.alpha})`;
  ctx.lineWidth = 1;
  const arm = p.r * 1.4;
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(-arm, 0);
    ctx.lineTo(arm, 0);
    ctx.stroke();
  }
  ctx.restore();
}

function drawPetal(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(0, -p.size * 0.6);
  ctx.bezierCurveTo(p.size * 0.65, -p.size * 0.65, p.size * 0.75, p.size * 0.4, 0, p.size * 0.65);
  ctx.bezierCurveTo(-p.size * 0.75, p.size * 0.4, -p.size * 0.65, -p.size * 0.65, 0, -p.size * 0.6);
  ctx.fill();
  ctx.restore();
}

function drawLeaf(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.ellipse(0, 0, p.size * 0.75, p.size * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120, 53, 15, 0.45)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-p.size * 0.6, 0);
  ctx.lineTo(p.size * 0.65, 0);
  ctx.stroke();
  ctx.restore();
}

export default function HeroSeasonEffect({ effect = 'winter', theme = 'dark', speed = 0.75 }) {
  const canvasRef = useRef(null);
  const speedRef = useRef(speed);
  useEffect(() => {
    speedRef.current = typeof speed === 'number' && speed > 0 ? speed : 0.75;
  }, [speed]);
  const meta = SEASON_META[effect] || SEASON_META.off;

  useEffect(() => {
    if (!effect || effect === 'off') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = 0;
    let isHidden = typeof document !== 'undefined' && document.hidden;

    const setupSize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect?.width || 600));
      height = Math.max(180, Math.floor(rect?.height || 260));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const baseCount = PARTICLE_COUNTS[effect] || 32;
      const targetCount = reducedMotion ? Math.max(10, Math.floor(baseCount * 0.45)) : baseCount;
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () => createParticle(effect, width, height, true));
      } else {
        while (particles.length < targetCount) {
          particles.push(createParticle(effect, width, height, true));
        }
        if (particles.length > targetCount) {
          particles = particles.slice(0, targetCount);
        }
      }
    };

    setupSize();

    const resizeObs =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => setupSize())
        : null;
    if (resizeObs && canvas.parentElement) {
      resizeObs.observe(canvas.parentElement);
    }

    const onVisChange = () => {
      isHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisChange);

    const isLight = theme === 'light';
    const baseScale = reducedMotion ? 0.45 : 1;
    let lastTime = performance.now();

    const tick = (now) => {
      const dtFrames = Math.min(3, Math.max(0.2, (now - lastTime) / 16.667));
      lastTime = now;

      if (!isHidden && width > 0 && height > 0) {
        const speedScale = baseScale * speedRef.current * dtFrames;
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.phase += effect === 'summer' ? p.pulseSpeed * speedScale : 0.02 * speedScale;

          if (effect === 'summer') {
            p.x += (p.vx + Math.sin(p.phase * 0.8) * 0.25) * speedScale;
            p.y += p.vy * speedScale;
            if (p.y < -12) {
              particles[i] = createParticle(effect, width, height, false);
            } else if (p.x < -12) p.x = width + 10;
            else if (p.x > width + 12) p.x = -10;

            const pulse = 0.45 + 0.55 * Math.sin(p.phase);
            const alpha = p.alpha * pulse;
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
            grad.addColorStop(0, p.color);
            grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
            ctx.save();
            ctx.globalAlpha = isLight ? alpha * 0.85 : alpha;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            continue;
          }

          // Falling particle (winter / spring / autumn)
          p.x += (p.vx + Math.sin(p.phase) * p.sway) * speedScale;
          p.y += p.vy * speedScale;
          if (p.vRot) p.rot += p.vRot * speedScale;

          if (p.y > height + 16) {
            particles[i] = createParticle(effect, width, height, false);
            continue;
          }
          if (p.x < -16) p.x = width + 12;
          if (p.x > width + 16) p.x = -12;

          if (effect === 'winter') {
            if (p.crystal) {
              drawSnowCrystal(ctx, p, isLight);
            } else {
              const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 1.9);
              if (isLight) {
                grad.addColorStop(0, `rgba(147, 197, 253, ${Math.min(0.9, p.alpha)})`);
                grad.addColorStop(0.55, `rgba(191, 219, 254, ${p.alpha * 0.45})`);
                grad.addColorStop(1, 'rgba(191, 219, 254, 0)');
              } else {
                grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
                grad.addColorStop(0.55, `rgba(224, 242, 254, ${p.alpha * 0.45})`);
                grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
              }
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.r * 1.9, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (effect === 'spring') {
            drawPetal(ctx, p);
          } else {
            drawLeaf(ctx, p);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisChange);
      if (resizeObs) resizeObs.disconnect();
    };
  }, [effect, theme]);

  if (!effect || effect === 'off') return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: '-8px -12px',
        borderRadius: '28px',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        background: meta.glow,
        WebkitMaskImage: 'radial-gradient(ellipse 96% 92% at 50% 48%, #000 72%, transparent 100%)',
        maskImage: 'radial-gradient(ellipse 96% 92% at 50% 48%, #000 72%, transparent 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
    </div>
  );
}

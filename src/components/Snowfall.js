import { useEffect, useRef } from 'react';
import './Snowfall.css';

const FLAKE_COLORS = [
  '125, 145, 175', // cool winter slate
  '147, 176, 212', // crisp frost blue-gray
  '168, 204, 248', // icy sky blue
];

function createFlake(width, height, startAtTop = false) {
  const isCrystal = Math.random() < 0.35;
  const radius = isCrystal ? 3.2 + Math.random() * 3.4 : 1.8 + Math.random() * 2.6;
  const color = FLAKE_COLORS[Math.floor(Math.random() * FLAKE_COLORS.length)];
  const depth = 0.55 + Math.random() * 0.75; // parallax factor for wind & speed

  return {
    x: Math.random() * width,
    y: startAtTop ? -radius * 2 - Math.random() * 30 : Math.random() * height,
    vx: 0,
    vy: 0,
    radius,
    depth,
    speedY: (20 + Math.random() * 28) * depth,
    driftAmp: 10 + Math.random() * 16,
    driftFreq: 0.45 + Math.random() * 0.65,
    phase: Math.random() * Math.PI * 2,
    alpha: isCrystal ? 0.42 + Math.random() * 0.24 : 0.34 + Math.random() * 0.28,
    color,
    isCrystal,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.5,
  };
}

function drawCrystal(ctx, x, y, r, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 3; i += 1) {
    const angle = (i * Math.PI) / 3;
    const dx = Math.cos(angle) * r;
    const dy = Math.sin(angle) * r;
    ctx.moveTo(-dx, -dy);
    ctx.lineTo(dx, dy);
  }
  ctx.stroke();
  ctx.restore();
}

function Snowfall() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const mediaQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (mediaQuery && mediaQuery.matches) {
      return undefined;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let rafId = null;
    let lastTime = performance.now();

    const pointer = {
      active: false,
      x: width / 2,
      y: height / 2,
      vx: 0,
      vy: 0,
      lastX: width / 2,
      lastY: height / 2,
    };
    let smoothWind = 0;

    const getFlakeCount = (w) => Math.min(Math.max(Math.floor(w / 16), 45), 95);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getFlakeCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, false)
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes = flakes.slice(0, targetCount);
      }
    };

    const updatePointer = (x, y) => {
      if (!pointer.active) {
        pointer.active = true;
        pointer.lastX = x;
        pointer.lastY = y;
      }
      pointer.vx = Math.max(-45, Math.min(45, x - pointer.lastX));
      pointer.vy = Math.max(-45, Math.min(45, y - pointer.lastY));
      pointer.lastX = x;
      pointer.lastY = y;
      pointer.x = x;
      pointer.y = y;
    };

    const handleMouseMove = (event) => {
      updatePointer(event.clientX, event.clientY);
    };

    const handleTouchMove = (event) => {
      if (event.touches && event.touches.length > 0) {
        updatePointer(event.touches[0].clientX, event.touches[0].clientY);
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    const render = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Subtle breeze steering based on pointer X relative to center
      const targetWind = pointer.active
        ? ((pointer.x / Math.max(width, 1)) - 0.5) * 90
        : 0;
      smoothWind += (targetWind - smoothWind) * Math.min(dt * 3, 1);

      // Decay pointer impulse smoothly
      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      const influenceRadius = 140;
      const influenceRadiusSq = influenceRadius * influenceRadius;
      const damping = Math.pow(0.22, dt);

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.phase += f.driftFreq * dt;

        // Cursor repulsion + wake swirl
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq > 0.01 && distSq < influenceRadiusSq) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / influenceRadius;
            const push = falloff * 320 * dt;
            f.vx += (dx / dist) * push + pointer.vx * falloff * 2.5;
            f.vy += (dy / dist) * push + pointer.vy * falloff * 1.8;
            f.rotation += (pointer.vx * 0.04 + falloff * 1.1) * dt;
          }
        }

        // Apply velocity damping back to calm falling
        f.vx *= damping;
        f.vy *= damping;

        // Update position with wind, sway, and cursor-driven velocity
        f.x += (smoothWind * f.depth + Math.cos(f.phase) * f.driftAmp + f.vx) * dt;
        f.y += (f.speedY + f.vy) * dt;
        f.rotation += f.spin * dt;

        // Wrap horizontally so wind/swipes never leave empty margins
        const pad = f.radius * 3;
        if (f.x < -pad) {
          f.x = width + pad;
        } else if (f.x > width + pad) {
          f.x = -pad;
        }

        // Recycle from top when falling off the bottom
        if (f.y > height + pad) {
          flakes[i] = createFlake(width, height, true);
          continue;
        }

        if (f.isCrystal) {
          ctx.strokeStyle = `rgba(${f.color}, ${f.alpha})`;
          ctx.lineWidth = 1.1;
          ctx.lineCap = 'round';
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation);
        } else {
          ctx.fillStyle = `rgba(${f.color}, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    const handleReducedMotionChange = (event) => {
      if (event.matches) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        ctx.clearRect(0, 0, width, height);
      } else if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    rafId = window.requestAnimationFrame(render);

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('touchend', handlePointerLeave, { passive: true });

    if (mediaQuery && mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleReducedMotionChange);
    }

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('touchend', handlePointerLeave);
      if (mediaQuery && mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handleReducedMotionChange);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="snowfall-canvas" aria-hidden="true" />;
}

export default Snowfall;

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const PALETTE = ['#ffb3d1', '#ffd98a', '#c9b3ff', '#a8d8ff', '#b8f2d8', '#ff9fc0', '#fff1c1'];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/**
 * Fireworks + confetti on a single canvas.
 * Only animates while visible (or while particles are still alive).
 * Imperative API via ref: burst(n), heartAt(clientX, clientY), confetti(n)
 */
const SkyCanvas = forwardRef(function SkyCanvas({ autoFire = true, className = '' }, ref) {
  const canvasRef = useRef(null);
  const autoRef = useRef(autoFire);
  autoRef.current = autoFire;

  const s = useRef({
    rockets: [],
    sparks: [],
    confetti: [],
    w: 0,
    h: 0,
    visible: false,
    raf: 0,
    nextAuto: 0,
    mobile: false,
    kick: null,
    timers: [],
  });

  const explode = (x, y, color = pick(PALETTE), kind = 'ring') => {
    const st = s.current;
    const scale = Math.min(1.25, Math.max(0.6, Math.min(st.w, st.h) / 650));
    if (kind === 'heart') {
      const n = st.mobile ? 64 : 100;
      for (let i = 0; i < n; i += 1) {
        const t = (i / n) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const sp = 0.3 * scale;
        st.sparks.push({
          x,
          y,
          vx: hx * sp,
          vy: hy * sp,
          life: 1,
          decay: 0.008 + Math.random() * 0.003,
          color: i % 3 ? '#ffb3d1' : '#fff1c1',
          size: 2.4,
          drag: 0.962,
          grav: 0.018,
        });
      }
    } else {
      const n = st.mobile ? 46 : 78;
      const second = pick(PALETTE);
      for (let i = 0; i < n; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const sp = (1.2 + Math.random() * 3.6) * scale;
        st.sparks.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          decay: 0.011 + Math.random() * 0.011,
          color: Math.random() < 0.75 ? color : second,
          size: 1.5 + Math.random() * 1.3,
          drag: 0.975,
          grav: 0.045,
        });
      }
    }
    st.sparks.push({ x, y, vx: 0, vy: 0, life: 1, decay: 0.07, color: '#fff', size: 16, drag: 1, grav: 0, flash: true });
    st.kick?.();
  };

  const launch = (x, targetY, kind = 'ring') => {
    const st = s.current;
    if (!st.w) return;
    const g = 0.09;
    const startY = st.h + 10;
    const dist = Math.max(80, startY - targetY);
    st.rockets.push({
      x,
      y: startY,
      vx: (Math.random() - 0.5) * 0.7,
      vy: -Math.sqrt(2 * g * dist),
      g,
      color: pick(PALETTE),
      kind,
      trail: [],
    });
    st.kick?.();
  };

  const confetti = (count) => {
    const st = s.current;
    if (!st.w) return;
    const n = count ?? (st.mobile ? 90 : 170);
    for (let i = 0; i < n; i += 1) {
      st.confetti.push({
        x: st.w * (0.5 + (Math.random() - 0.5) * 0.35),
        y: st.h * 0.62,
        vx: (Math.random() - 0.5) * (st.mobile ? 11 : 16),
        vy: -(6 + Math.random() * 12),
        rot: Math.random() * 6.28,
        vr: (Math.random() - 0.5) * 0.3,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 6,
        tilt: Math.random() * 6.28,
        vt: 0.05 + Math.random() * 0.12,
        color: pick(PALETTE),
      });
    }
    st.kick?.();
  };

  useImperativeHandle(ref, () => ({
    burst(n = 6) {
      const st = s.current;
      for (let i = 0; i < n; i += 1) {
        st.timers.push(
          setTimeout(() => launch(st.w * (0.12 + Math.random() * 0.76), st.h * (0.1 + Math.random() * 0.3)), i * 230),
        );
      }
    },
    heartAt(clientX, clientY) {
      const r = canvasRef.current?.getBoundingClientRect();
      if (!r) return;
      explode(clientX - r.left, clientY - r.top, '#ffb3d1', 'heart');
    },
    confetti,
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const st = s.current;
    st.mobile = window.innerWidth < 768;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, st.mobile ? 1.25 : 1.75);
      st.w = r.width;
      st.h = r.height;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let last = performance.now();
    const busy = () => st.rockets.length || st.sparks.length || st.confetti.length;

    const frame = (now) => {
      const dt = Math.min(2.5, (now - last) / 16.67);
      last = now;
      ctx.clearRect(0, 0, st.w, st.h);

      if (autoRef.current && st.visible && now > st.nextAuto) {
        launch(st.w * (0.1 + Math.random() * 0.8), st.h * (0.08 + Math.random() * 0.3));
        st.nextAuto = now + (st.mobile ? 1400 : 900) + Math.random() * 1400;
      }

      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      // Rockets
      for (let i = st.rockets.length - 1; i >= 0; i -= 1) {
        const r = st.rockets[i];
        r.trail.push(r.x, r.y);
        if (r.trail.length > 18) r.trail.splice(0, 2);
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += r.g * dt;
        ctx.globalAlpha = 0.6;
        ctx.strokeStyle = '#ffe6c2';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(r.trail[0], r.trail[1]);
        for (let k = 2; k < r.trail.length; k += 2) ctx.lineTo(r.trail[k], r.trail[k + 1]);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fff6e0';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, 6.283);
        ctx.fill();
        if (r.vy >= -0.4) {
          explode(r.x, r.y, r.color, r.kind);
          st.rockets.splice(i, 1);
        }
      }

      // Sparks
      for (let i = st.sparks.length - 1; i >= 0; i -= 1) {
        const p = st.sparks[i];
        const px = p.x;
        const py = p.y;
        const drag = Math.pow(p.drag, dt);
        p.vx *= drag;
        p.vy = p.vy * drag + p.grav * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= p.decay * dt;
        if (p.life <= 0) {
          st.sparks.splice(i, 1);
          continue;
        }
        if (p.flash) {
          ctx.globalAlpha = p.life * 0.7;
          const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          grd.addColorStop(0, 'rgba(255,255,255,0.9)');
          grd.addColorStop(1, 'rgba(255,220,240,0)');
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4, 0, 6.283);
          ctx.fill();
        } else {
          ctx.globalAlpha = p.life < 0.35 ? p.life * (0.5 + Math.random() * 0.9) : p.life;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.beginPath();
          ctx.moveTo(px - p.vx * 2.4, py - p.vy * 2.4);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      // Confetti
      for (let i = st.confetti.length - 1; i >= 0; i -= 1) {
        const c = st.confetti[i];
        c.vx *= Math.pow(0.985, dt);
        c.vy = Math.min(c.vy + 0.22 * dt, 3.4);
        c.x += (c.vx + Math.sin(c.tilt) * 0.6) * dt;
        c.y += c.vy * dt;
        c.rot += c.vr * dt;
        c.tilt += c.vt * dt;
        if (c.y > st.h + 30) {
          st.confetti.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, Math.cos(c.tilt));
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      if (st.visible || busy()) st.raf = requestAnimationFrame(frame);
      else st.raf = 0;
    };

    const kick = () => {
      if (!st.raf) {
        last = performance.now();
        st.raf = requestAnimationFrame(frame);
      }
    };
    st.kick = kick;

    const io = new IntersectionObserver(
      ([entry]) => {
        st.visible = entry.isIntersecting;
        if (st.visible) kick();
      },
      { rootMargin: '80px' },
    );
    io.observe(canvas);

    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(st.raf);
      st.timers.forEach(clearTimeout);
      st.timers = [];
      st.raf = 0;
      st.kick = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={canvasRef} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden />;
});

export default SkyCanvas;

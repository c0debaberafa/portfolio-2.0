<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

// A quiet version of the old particles.js background: same orange linked
// dots, but drawn only in the side gutters of wide screens (the CSS mask in
// style.css fades it out before it reaches the text column).

const canvas = ref<HTMLCanvasElement | null>(null);

const MIN_WIDTH = 1200; // below this there are no gutters worth filling
const LINK = 120; // px, max distance for a line between two dots
const GRAB = 150; // px, max distance for a line to the cursor

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

let raf = 0;
let stop = () => {};

onMounted(() => {
  const el = canvas.value;
  const ctx = el?.getContext("2d");
  if (!el || !ctx) return;

  const wide = window.matchMedia(`(min-width: ${MIN_WIDTH}px)`);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let w = 0;
  let h = 0;
  let dots: Dot[] = [];
  let color = "#fc3113";
  const mouse = { x: -9999, y: -9999 };

  const gutter = () => Math.max(0, (w - 1000) / 2);

  const seed = () => {
    const g = gutter();
    const count = Math.round(Math.min(70, (g * 2 * h) / 14000));
    dots = Array.from({ length: count }, () => {
      const left = Math.random() < 0.5;
      return {
        x: left ? Math.random() * g : w - Math.random() * g,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1.3 + Math.random() * 1,
        phase: Math.random() * Math.PI * 2,
      };
    });
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    el.width = w * dpr;
    el.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    color =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim() || color;
    seed();
  };

  const draw = (t: number) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    const g = gutter();

    for (const d of dots) {
      d.x += d.vx;
      d.y += d.vy;
      if (d.y < -10) d.y = h + 10;
      if (d.y > h + 10) d.y = -10;
      // Keep each dot in its own gutter: turn back at the text column.
      const left = d.x < w / 2;
      if (left ? d.x > g : d.x < w - g) d.vx *= -1;
      if (d.x < -10) d.x = left ? g : w + 10;
      if (d.x > w + 10) d.x = left ? -10 : w - g;

      ctx.globalAlpha = 0.65 + 0.3 * Math.sin(t / 1400 + d.phase);
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < dots.length; i++) {
      const a = dots[i]!;
      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j]!;
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < LINK) {
          ctx.globalAlpha = 0.5 * (1 - dist / LINK);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < GRAB) {
        ctx.globalAlpha = 0.8 * (1 - md / GRAB);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  };

  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };

  const start = () => {
    cancelAnimationFrame(raf);
    if (!wide.matches || document.hidden) return;
    resize();
    if (still.matches) draw(0);
    else raf = requestAnimationFrame(loop);
  };

  const onMove = (e: PointerEvent) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  const onLeave = () => {
    mouse.x = mouse.y = -9999;
  };
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");

  window.addEventListener("resize", start);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", start);
  wide.addEventListener("change", start);
  still.addEventListener("change", start);
  scheme.addEventListener("change", start);
  start();

  stop = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", start);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("visibilitychange", start);
    wide.removeEventListener("change", start);
    still.removeEventListener("change", start);
    scheme.removeEventListener("change", start);
  };
});

onUnmounted(() => stop());
</script>

<template>
  <canvas ref="canvas" class="particle-field" aria-hidden="true" />
</template>

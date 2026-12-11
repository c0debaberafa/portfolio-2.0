<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

// Counts a figure like "$1.5M+" or "13×" up from zero the first time it is seen.
const props = withDefaults(
  // sinceLoad: the delay counts from page load, not from when the figure is seen.
  defineProps<{ value: string; delay?: number; duration?: number; sinceLoad?: boolean }>(),
  { delay: 0, duration: 1400, sinceLoad: false },
);

const match = props.value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
const prefix = match?.[1] ?? "";
const target = match ? Number(match[2]) : 0;
const decimals = match?.[2]?.split(".")[1]?.length ?? 0;
const suffix = match?.[3] ?? "";

const format = (n: number) => `${prefix}${n.toFixed(decimals)}${suffix}`;
const shown = ref(match ? format(0) : props.value);
const el = ref<HTMLElement>();

let observer: IntersectionObserver | undefined;
let timer: number | undefined;
let frame: number | undefined;

function run() {
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / props.duration);
    const eased = 1 - Math.pow(1 - t, 4);
    shown.value = t < 1 ? format(target * eased) : props.value;
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
}

onMounted(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!match || reduced || typeof IntersectionObserver === "undefined") {
    shown.value = props.value;
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      observer?.disconnect();
      const wait = props.sinceLoad
        ? Math.max(0, props.delay - performance.now())
        : props.delay;
      timer = window.setTimeout(run, wait);
    },
    { threshold: 0.5 },
  );
  if (el.value) observer.observe(el.value);
});

onBeforeUnmount(() => {
  observer?.disconnect();
  if (timer) clearTimeout(timer);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <span ref="el" :aria-label="value"><span aria-hidden="true">{{ shown }}</span></span>
</template>

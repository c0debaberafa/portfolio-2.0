import { onBeforeUnmount, onMounted, ref } from "vue";

// Tracks which nav item should glow: the section crossing the upper third of
// the screen, mapped to a nav href. At the very bottom, `last` always wins.
export function useActiveSection(navFor: Record<string, string>, last: string) {
  const active = ref("");
  let frame = 0;

  function update() {
    frame = 0;
    const line = window.innerHeight * 0.35;
    let current = "";
    for (const el of document.querySelectorAll<HTMLElement>("main section[id]")) {
      if (el.getBoundingClientRect().top <= line) current = navFor[el.id] ?? "";
    }
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    active.value = atBottom ? last : current;
  }
  function onScroll() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  onMounted(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  });
  onBeforeUnmount(() => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    if (frame) cancelAnimationFrame(frame);
  });

  return active;
}

import type { Directive } from "vue";

// Fades components in the first time they scroll into view. Components that
// arrive together (say, a list) are staggered so they fade in one after another.
const STAGGER_MS = 90;
const MAX_STAGGER_MS = 450;

const observer =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver(
        (entries) => {
          const arriving = entries
            .filter((e) => e.isIntersecting)
            .map((e) => e.target as HTMLElement)
            .sort((a, b) =>
              a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
            );
          arriving.forEach((el, i) => {
            const delay = Math.min(i * STAGGER_MS, MAX_STAGGER_MS);
            el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-visible");
            // Clear the delay once faded in, so hover transitions aren't held back.
            setTimeout(() => (el.style.transitionDelay = ""), delay + 900);
            observer?.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
      );

export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    if (observer) observer.observe(el);
    else el.classList.add("is-visible");
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};

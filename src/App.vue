<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import ParticleField from "./components/ParticleField.vue";
import SiteSection from "./components/SiteSection.vue";
import WorkItem from "./components/WorkItem.vue";
import CountUp from "./components/CountUp.vue";
import {
  profile,
  figures,
  selected,
  concepts,
  aiWork,
  bizdev,
  experience,
  earlier,
  background,
  afk,
} from "./content";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Agents", href: "#ai" },
  { label: "Business", href: "#business" },
  { label: "About", href: "#about" },
];
const year = new Date().getFullYear();

// Which nav item glows: the section crossing the upper third of the screen.
// Experience, earlier projects and AFK count as About; contact lights "Say hi".
const navFor: Record<string, string> = {
  work: "#work",
  ai: "#ai",
  business: "#business",
  experience: "#about",
  earlier: "#about",
  about: "#about",
  afk: "#about",
  contact: "#contact",
};
const active = ref("");
let frame = 0;
function updateActive() {
  frame = 0;
  const line = window.innerHeight * 0.35;
  let current = "";
  for (const el of document.querySelectorAll<HTMLElement>("main section[id]")) {
    if (el.getBoundingClientRect().top <= line) current = navFor[el.id] ?? "";
  }
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
  active.value = atBottom ? "#contact" : current;
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(updateActive);
}
onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  updateActive();
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (frame) cancelAnimationFrame(frame);
});
</script>

<template>
  <ParticleField />

  <header
    class="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md"
  >
    <nav
      class="mx-auto flex h-14 max-w-[920px] items-center justify-between px-6"
      aria-label="Main"
    >
      <a
        href="#top"
        class="flex items-center gap-2.5 text-accent"
        :aria-label="profile.name"
      >
        <span class="tora-mark h-7 w-7" aria-hidden="true" />
      </a>
      <div class="flex items-center gap-5 text-muted">
        <a
          v-for="n in nav"
          :key="n.href"
          :href="n.href"
          class="nav-link hidden hover:text-fg sm:inline"
          :class="{ 'is-active': active === n.href }"
          :aria-current="active === n.href ? 'location' : undefined"
          >{{ n.label }}</a
        >
        <a
          href="#contact"
          class="say-hi rounded-full border border-line px-3 py-1 text-fg hover:border-accent hover:text-accent"
          :class="{ 'is-active': active === '#contact' }"
          >Say hi</a
        >
      </div>
    </nav>
  </header>

  <main id="top" class="relative z-10 mx-auto max-w-[920px] px-6">
    <!-- Hero -->
    <section class="pb-14 pt-10 md:pb-20 md:pt-16">
      <div
        class="portrait h-28 w-28 shrink-0 overflow-hidden rounded-full sm:h-32 sm:w-32"
      >
        <img
          src="/rafa.jpg"
          alt="Portrait of Rafa Partosa"
          width="128"
          height="128"
          class="h-full w-full object-cover"
        />
      </div>
      <p
        class="enter mt-9 font-mono text-xs uppercase leading-relaxed tracking-[0.08em] text-faint"
        style="--d: 450ms"
      >
        <span class="text-accent"
          ><template v-for="(role, i) in profile.roles.split(' / ')" :key="role"
            ><template v-if="i"> / </template
            ><span class="whitespace-nowrap">{{ role }}</span></template
          ></span
        >
        <span class="mx-2 text-line" aria-hidden="true">|</span>
        <span class="whitespace-nowrap">{{ profile.place }}</span>
      </p>

      <h1
        class="enter mt-3 text-balance text-[40px] font-medium leading-[1.1] tracking-tight"
        style="--d: 550ms"
      >
        {{ profile.greeting }}
      </h1>
      <p
        v-for="(para, i) in profile.intro"
        :key="i"
        class="enter mt-5 max-w-[64ch] text-muted first-of-type:mt-6"
        :style="{ '--d': `${650 + i * 100}ms` }"
      >
        {{ para }}
      </p>

      <div
        class="enter mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
        style="--d: 850ms"
      >
        <a
          :href="`mailto:${profile.email}`"
          class="rounded-full bg-fg px-4 py-2 font-mono font-medium text-bg transition-colors hover:bg-accent hover:text-white"
          >{{ profile.email }}</a
        >
        <a
          v-for="l in profile.links"
          :key="l.href"
          :href="l.href"
          target="_blank"
          rel="noopener noreferrer"
          class="link"
          >{{ l.label }} ↗</a
        >
      </div>

      <dl
        class="enter mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-5"
        style="--d: 950ms"
      >
        <div v-for="f in figures" :key="f.label" class="flex flex-col">
          <dt class="order-2 mt-1 leading-snug text-muted">
            {{ f.label }}
          </dt>
          <dd class="text-[40px] font-medium leading-tight tabular-nums tracking-tight">
            <CountUp :value="f.value" :delay="950" since-load />
          </dd>
        </div>
      </dl>
    </section>

    <SiteSection id="work" index="01" title="Selected work">
      <WorkItem v-for="item in selected" :key="item.title" :item="item" />

      <div class="mt-4 border-t border-line pt-7">
        <h3 v-reveal class="reveal label">More concepts · not yet installed</h3>
        <p v-reveal class="reveal mt-2 max-w-[62ch] text-muted">
          Proposals I've led for operators and rights holders in 2026. Client
          names left out.
        </p>
        <ul class="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
          <li v-for="c in concepts" :key="c.title" v-reveal class="reveal">
            <p class="font-medium">{{ c.title }}</p>
            <p class="mt-1 text-muted">{{ c.body }}</p>
          </li>
        </ul>
      </div>
    </SiteSection>

    <SiteSection id="ai" index="02" title="Building with agents">
      <p v-reveal class="reveal mb-8 max-w-[62ch]">{{ aiWork.intro }}</p>

      <div>
        <WorkItem v-for="item in aiWork.items" :key="item.title" :item="item" />
      </div>
    </SiteSection>

    <SiteSection id="business" index="03" title="Business development">
      <p v-reveal class="reveal mb-8 max-w-[62ch]">{{ bizdev.intro }}</p>
      <WorkItem v-for="item in bizdev.items" :key="item.title" :item="item" />
    </SiteSection>

    <SiteSection id="experience" index="04" title="Experience">
      <ol>
        <li
          v-for="e in experience"
          :key="e.company"
          v-reveal
          class="reveal grid gap-x-6 gap-y-1 border-t border-line py-5 first:border-t-0 first:pt-0 sm:grid-cols-[112px_1fr]"
        >
          <span class="label pt-1">{{ e.time }}</span>
          <div>
            <h3 class="font-medium">
              <a
                v-if="e.href"
                :href="e.href"
                target="_blank"
                rel="noopener noreferrer"
                class="link"
                >{{ e.company }}</a
              >
              <template v-else>{{ e.company }}</template>
              <span class="font-normal text-muted"> · {{ e.title }}</span>
            </h3>
            <p class="mt-1 text-muted">{{ e.body }}</p>
            <p class="mt-1 font-mono text-xs text-faint">{{ e.place }}</p>
          </div>
        </li>
      </ol>
    </SiteSection>

    <SiteSection id="earlier" index="05" title="Earlier projects">
      <ul>
        <li
          v-for="p in earlier"
          :key="p.title"
          v-reveal
          class="reveal border-t border-line first:border-t-0"
        >
          <component
            :is="p.href ? 'a' : 'div'"
            :href="p.href"
            :target="p.href ? '_blank' : undefined"
            :rel="p.href ? 'noopener noreferrer' : undefined"
            class="group grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[168px_1fr_auto]"
          >
            <span
              class="font-medium transition-colors"
              :class="{ 'group-hover:text-accent': p.href }"
              >{{ p.title }}</span
            >
            <span class="text-muted">{{ p.body }}</span>
            <span class="label hidden pt-1 sm:block"
              >{{ p.time }}<template v-if="p.href"> ↗</template></span
            >
          </component>
        </li>
      </ul>
    </SiteSection>

    <SiteSection id="about" index="06" title="About">
      <dl class="grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <div v-for="b in background" :key="b.label" v-reveal class="reveal">
          <dt class="label">{{ b.label }}</dt>
          <dd
            v-for="line in b.lines"
            :key="line"
            class="mt-1.5 text-muted first-of-type:mt-2"
          >
            {{ line }}
          </dd>
        </div>
      </dl>
    </SiteSection>

    <section
      id="afk"
      class="scroll-mt-20 border-t border-line py-14 font-mono md:py-20"
    >
      <div
        v-reveal
        class="reveal relative rounded-2xl border border-accent/60 p-6 sm:p-10"
        style="border-color: color-mix(in srgb, var(--accent) 55%, transparent)"
      >
        <span
          class="absolute -top-3 left-6 bg-bg px-2 font-mono text-xs uppercase tracking-[0.08em] text-accent sm:left-10"
          >AFK</span
        >
        <div class="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h2
              class="max-w-[40ch] font-medium"
            >
              {{ afk.title }}
            </h2>
            <p class="mt-4 max-w-[60ch] leading-relaxed text-muted">{{ afk.body }}</p>
          </div>
          <dl class="flex gap-8 md:flex-col md:gap-4 md:text-right">
            <div v-for="s in afk.stats" :key="s.label">
              <dd class="text-[40px] font-medium leading-tight tabular-nums">
                <CountUp :value="s.value" :delay="400" />
              </dd>
              <dt class="label mt-0.5">{{ s.label }}</dt>
            </div>
          </dl>
        </div>
        <a
          :href="afk.spotify"
          target="_blank"
          rel="noopener noreferrer"
          class="link mt-6 inline-block"
          >Listen to my first single ↗</a
        >
      </div>
    </section>

    <section
      id="contact"
      class="scroll-mt-20 border-t border-line py-16 md:py-24"
    >
      <p v-reveal class="reveal label">Contact</p>
      <h2
        v-reveal
        class="reveal mt-3 max-w-[26ch] text-balance text-[40px] font-medium leading-[1.1] tracking-tight"
      >
        Always open to interesting conversations with good people. Say hi!
      </h2>
      <p v-reveal class="reveal mt-3 text-muted">Products, partnerships, or a good coffee spot in Tokyo. I'll bring number 449.</p>
      <a
        :href="`mailto:${profile.email}`"
        v-reveal
        class="reveal link mt-6 inline-block"
        >{{ profile.email }}</a
      >
    </section>
  </main>

  <footer class="relative z-10 border-t border-line">
    <div
      class="mx-auto flex max-w-[920px] flex-wrap items-center justify-between gap-3 px-6 py-6 font-mono text-xs text-faint"
    >
      <span>© {{ year }} {{ profile.name }}</span>
      <span class="flex gap-5">
        <a
          v-for="l in profile.links"
          :key="l.href"
          :href="l.href"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-accent"
          >{{ l.label }}</a
        >
        <a :href="afk.spotify" target="_blank" rel="noopener noreferrer" class="transition-colors hover:text-accent">Spotify</a>
      </span>
    </div>
  </footer>
</template>

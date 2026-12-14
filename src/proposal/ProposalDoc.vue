<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import SiteSection from "../components/SiteSection.vue";
import CartIdea from "./CartIdea.vue";
import PdfButton from "./PdfButton.vue";
import { profile } from "../content";
import { useActiveSection } from "../useActiveSection";
import type { Proposal, Unlocked } from "./types";

const props = defineProps<{ proposal: Proposal; pdf: Unlocked["pdfs"]["proposal"] }>();
defineEmits<{ lock: [] }>();
const p = props.proposal;

const nav = [
  { label: "Packages", href: "#packages" },
  { label: "After launch", href: "#partnership" },
  { label: "Timeline", href: "#timeline" },
  { label: "Working together", href: "#working" },
];
const active = useActiveSection(
  {
    packages: "#packages",
    partnership: "#partnership",
    timeline: "#timeline",
    working: "#working",
    contact: "#contact",
  },
  "#contact",
);

const contents = [
  { title: p.findings.title, href: "#findings" },
  { title: p.packages.title, href: "#packages" },
  { title: p.partnership.title, href: "#partnership" },
  { title: p.timeline.title, href: "#timeline" },
  { title: p.working.title, href: "#working" },
];

const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(p.close.subject)}`;
const saveAs = p.files.proposal;

// Printed copies open the one dropdown, then the page goes back to how it was.
const more = ref<HTMLDetailsElement>();
let wasOpen = false;
function expandForPrint() {
  wasOpen = more.value?.open ?? false;
  if (more.value) more.value.open = true;
}
function restoreAfterPrint() {
  if (more.value) more.value.open = wasOpen;
}
onMounted(() => {
  window.addEventListener("beforeprint", expandForPrint);
  window.addEventListener("afterprint", restoreAfterPrint);
});
onBeforeUnmount(() => {
  window.removeEventListener("beforeprint", expandForPrint);
  window.removeEventListener("afterprint", restoreAfterPrint);
});
</script>

<template>
  <header class="no-print sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
    <nav
      class="mx-auto flex h-14 max-w-[920px] items-center justify-between px-6"
      aria-label="Proposal"
    >
      <a href="/" class="flex" :aria-label="`${profile.name}, home`">
        <span class="tora-mark h-7 w-7" aria-hidden="true" />
      </a>
      <div class="flex items-center gap-5 text-muted">
        <a
          v-for="n in nav"
          :key="n.href"
          :href="n.href"
          class="nav-link hidden hover:text-fg md:inline"
          :class="{ 'is-active': active === n.href }"
          :aria-current="active === n.href ? 'location' : undefined"
          >{{ n.label }}</a
        >
        <PdfButton
          file="/proposal.bin"
          :pdf="pdf"
          :save-as="saveAs"
          class="rounded-full bg-accent px-4 py-1.5 font-medium text-white transition-colors hover:bg-fg"
        />
      </div>
    </nav>
  </header>

  <main id="top" class="relative z-10 mx-auto max-w-[920px] px-6">
    <section class="pb-14 pt-14 md:pb-20 md:pt-24">
      <span class="tora-mark mb-10 !hidden h-9 w-9 print:!inline-block" aria-hidden="true" />
      <p class="enter">
        <span class="font-medium text-accent">{{ p.preparedFor }}</span>
        <span class="block text-muted">{{ p.kind }}</span>
        <span class="mt-2 block text-xs text-faint">{{ p.preparedBy }}</span>
      </p>
      <h1
        class="enter mt-6 max-w-[18ch] text-[40px] font-medium leading-[1.1] tracking-tight"
        style="--d: 100ms"
      >
        {{ p.title }}
      </h1>
      <div class="enter mt-6 max-w-[62ch] space-y-3 text-muted" style="--d: 200ms">
        <p v-for="text in p.intro" :key="text">{{ text }}</p>
      </div>
      <div class="enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-5" style="--d: 300ms">
        <a
          href="#packages"
          class="no-print rounded-full bg-fg px-5 py-2.5 font-medium text-bg transition-colors hover:bg-accent hover:text-white"
          >{{ p.heroCta }}</a
        >
        <dl class="flex flex-wrap gap-x-8 gap-y-2">
          <div v-for="f in p.facts" :key="f.label">
            <dt class="text-xs text-faint">{{ f.label }}</dt>
            <dd class="tabular-nums">{{ f.value }}</dd>
          </div>
        </dl>
      </div>
      <!-- Fills out the first page of the PDF. -->
      <ol class="mt-16 hidden border-b border-line print:block">
        <li v-for="(c, i) in contents" :key="c.title" class="border-t border-line py-3">
          <a :href="c.href"><span class="mr-4 tabular-nums text-accent">{{ i + 1 }}</span>{{ c.title }}</a>
        </li>
      </ol>
    </section>

    <SiteSection id="findings" index="01" :title="p.findings.title" wide>
      <p class="max-w-[66ch]">{{ p.findings.intro }}</p>
      <ul
        class="-mx-6 mt-10 flex snap-x scroll-px-6 gap-6 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 print:mx-0 print:mt-6 print:grid print:grid-cols-3 print:overflow-visible print:p-0"
      >
        <li v-for="f in p.findings.items" :key="f.title" class="w-[74vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none print:w-auto print:max-w-none">
          <img
            :src="f.image"
            :alt="f.alt"
            width="540"
            height="1080"
            class="h-auto w-full rounded-2xl border border-line"
          />
          <h3 class="mt-5 font-medium print:mt-3">{{ f.title }}</h3>
          <p class="mt-1 text-muted">{{ f.body }}</p>
        </li>
      </ul>
      <p class="mt-8 max-w-[66ch] text-xs text-faint print:mt-4">{{ p.findings.note }}</p>

      <div class="mt-14 grid break-inside-avoid items-center gap-x-8 gap-y-8 md:mt-20 md:grid-cols-2 print:mt-8 print:grid-cols-2">
        <div>
          <h3 class="font-medium">{{ p.findings.idea.title }}</h3>
          <p class="mt-2 max-w-[48ch] text-muted">{{ p.findings.idea.body }}</p>
          <p class="mt-4 max-w-[48ch] text-xs text-faint">{{ p.findings.idea.caption }}</p>
          <div class="mt-10 border-t border-line pt-5 print:mt-6">
            <h3 class="text-xs text-faint">{{ p.proof.title }}</h3>
            <p class="mt-1 font-medium">
              <a :href="p.proof.href" target="_blank" rel="noopener noreferrer" class="link">{{ p.proof.name }}</a>
            </p>
            <p class="mt-2 max-w-[48ch] text-muted">{{ p.proof.body }}</p>
          </div>
        </div>
        <CartIdea :cart="p.findings.idea.cart" class="mx-auto md:mr-0" />
      </div>
    </SiteSection>

    <SiteSection id="packages" index="02" :title="p.packages.title" wide>
      <p class="max-w-[66ch]">{{ p.packages.intro }}</p>
      <ul class="mt-8 grid gap-5 md:grid-cols-3 print:mt-4 print:grid-cols-3 print:gap-3 print:px-px">
        <li
          v-for="pkg in p.packages.items"
          :key="pkg.name"
          class="package flex flex-col rounded-2xl border p-5 print:p-3.5"
          :class="pkg.recommended ? 'border-fg' : 'border-line'"
        >
          <p v-if="pkg.recommended" class="mb-2 text-xs text-accent md:min-h-[1.65em] print:min-h-[1.65em]">
            {{ p.packages.recommended }}
          </p>
          <div v-else class="mb-2 hidden min-h-[1.65em] text-xs md:block print:block" aria-hidden="true" />
          <h3 class="font-medium">{{ pkg.name }}</h3>
          <p class="text-muted md:min-h-[3.3em] print:min-h-[3em]">{{ pkg.tagline }}</p>
          <p v-if="pkg.custom" class="mt-3 flex font-medium md:h-[50px] md:items-end md:pb-1.5 print:h-[38px] print:items-end print:pb-1">
            {{ pkg.price }}
          </p>
          <p v-else class="price mt-3 text-[40px] font-medium leading-tight tabular-nums tracking-tight">{{ pkg.price }}</p>
          <p class="text-muted md:min-h-[3.3em] print:min-h-0">{{ pkg.duration }}</p>
          <p v-if="pkg.body" class="mt-4 border-t border-line pt-4 print:mt-2 print:pt-3">{{ pkg.body }}</p>
          <ul :class="{ 'border-t border-line pt-4 print:pt-3': !pkg.body }" class="mt-4 space-y-2 print:mt-2 print:space-y-1.5">
            <li v-for="point in pkg.points" :key="point" class="dash">{{ point }}</li>
          </ul>
          <p class="mt-4 text-muted print:mt-3">{{ pkg.note }}</p>
          <div class="mt-auto pt-5 print:pt-3">
            <ul class="space-y-1 border-t border-line pt-4 text-muted print:pt-2.5">
              <li v-for="pay in pkg.payments" :key="pay">{{ pay }}</li>
            </ul>
          </div>
        </li>
      </ul>
      <p class="mt-8 max-w-[66ch] font-medium print:mt-3.5 print:max-w-none">{{ p.packages.flexible }}</p>
      <p class="mt-3 max-w-[66ch] print:mt-2 print:max-w-none">{{ p.packages.shared }}</p>
    </SiteSection>

    <SiteSection id="partnership" index="03" :title="p.partnership.title" wide>
      <p class="max-w-[20ch] text-[40px] font-medium leading-[1.1] tracking-tight print:max-w-none">{{ p.partnership.tagline }}</p>
      <div class="mt-6 max-w-[66ch] space-y-3 print:mt-4 print:max-w-none print:space-y-2">
        <p v-for="text in p.partnership.body" :key="text">{{ text }}</p>
      </div>

      <h3 class="mt-12 font-medium print:mt-5">{{ p.partnership.areasTitle }}</h3>
      <dl class="mt-4 border-b border-line print:mt-3">
        <div
          v-for="a in p.partnership.areas"
          :key="a.title"
          class="grid gap-x-8 gap-y-1 border-t border-line py-3.5 md:grid-cols-[232px_1fr] print:grid-cols-[210px_1fr] print:py-2"
        >
          <dt class="font-medium">{{ a.title }}</dt>
          <dd class="max-w-[66ch] text-muted">{{ a.body }}</dd>
        </div>
      </dl>
      <p class="mt-4 max-w-[66ch] print:mt-3 print:max-w-none">{{ p.partnership.areasNote }}</p>

      <div class="break-inside-avoid">
        <h3 class="mt-12 font-medium print:mt-5">{{ p.partnership.stepsTitle }}</h3>
        <ol class="mt-4 grid gap-x-8 md:grid-cols-3 print:mt-3 print:grid-cols-3 print:gap-x-6">
          <li v-for="(s, i) in p.partnership.steps" :key="s.title" class="border-t border-line py-4 print:py-2.5">
            <h4 class="font-medium">
              <span class="mr-2 tabular-nums text-accent">{{ i + 1 }}</span>{{ s.title }}
            </h4>
            <p class="mt-1 text-muted">{{ s.body }}</p>
          </li>
        </ol>
        <p class="mt-3 max-w-[66ch] text-muted print:mt-1 print:max-w-none">{{ p.partnership.testing }}</p>
      </div>
    </SiteSection>

    <SiteSection id="timeline" index="04" :title="p.timeline.title" wide>
      <p class="max-w-[66ch]">{{ p.timeline.intro }}</p>
      <!-- Rows stack on phones; the roles keep it a table for screen readers. -->
      <table role="table" class="mt-8 block w-full border-collapse text-left sm:table print:mt-5">
        <thead role="rowgroup" class="sr-only sm:not-sr-only sm:table-header-group">
          <tr role="row" class="border-b border-fg">
            <th
              v-for="(c, i) in p.timeline.columns"
              :key="c"
              role="columnheader"
              scope="col"
              class="py-3 pr-6 font-medium"
              :class="{ 'w-[26%]': i === 0 }"
            >
              {{ c }}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" class="block border-t border-fg sm:table-row-group sm:border-t-0">
          <tr
            v-for="(m, i) in p.timeline.items"
            :key="m.title"
            role="row"
            class="block border-b border-line py-4 align-top sm:table-row sm:py-0"
          >
            <th role="rowheader" scope="row" class="block p-0 font-medium sm:table-cell sm:py-4 sm:pr-6 print:py-3">
              <span class="mr-2 tabular-nums text-accent">{{ i + 1 }}</span>{{ m.title }}
            </th>
            <td role="cell" class="mt-1 block p-0 sm:table-cell sm:py-4 sm:pr-6 print:py-3">{{ m.body }}</td>
            <td role="cell" class="mt-1 block p-0 text-muted sm:table-cell sm:py-4 print:py-3">
              <span class="text-xs text-faint sm:hidden" aria-hidden="true">{{ p.timeline.columns[2] }}: </span>{{ m.need }}
            </td>
          </tr>
        </tbody>
      </table>
      <div class="mt-12 grid break-inside-avoid gap-x-12 gap-y-10 sm:grid-cols-2 print:mt-7 print:gap-x-8">
        <div>
          <h3 class="font-medium">{{ p.timeline.handoverTitle }}</h3>
          <ul class="mt-3 space-y-2">
            <li v-for="item in p.timeline.handover" :key="item" class="dash text-muted">{{ item }}</li>
          </ul>
        </div>
        <div>
          <h3 class="font-medium">{{ p.timeline.supportTitle }}</h3>
          <p v-for="s in p.timeline.support" :key="s" class="mt-3 text-muted">{{ s }}</p>
        </div>
      </div>
    </SiteSection>

    <SiteSection id="working" index="05" :title="p.working.title" wide>
      <dl>
        <div
          v-for="t in p.working.points"
          :key="t.label"
          class="grid gap-x-8 gap-y-1 border-t border-line py-3.5 md:grid-cols-[168px_1fr] print:grid-cols-[150px_1fr] print:py-2.5"
        >
          <dt class="font-medium">{{ t.label }}</dt>
          <dd class="max-w-[66ch] text-muted">{{ t.value }}</dd>
        </div>
      </dl>
      <details ref="more" class="more border-y border-line">
        <summary class="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-accent print:py-2.5">
          <h3 class="font-medium">{{ p.working.moreTitle }}</h3>
          <span class="sign no-print text-accent" aria-hidden="true">+</span>
        </summary>
        <ul class="max-w-[68ch] space-y-2 pb-6 text-muted print:pb-3">
          <li v-for="m in p.working.more" :key="m" class="dash">{{ m }}</li>
        </ul>
      </details>
      <p class="mt-8 max-w-[66ch] print:mt-4">{{ p.working.agreementLead }}</p>
      <p class="mt-3 print:mt-1">
        <a href="#agreement" class="enquire no-print">{{ p.working.agreementLabel }}</a>
        <a :href="p.agreement.url" class="enquire !hidden print:!inline">{{ p.working.agreementLabel }}</a>
      </p>
    </SiteSection>

    <section id="contact" class="scroll-mt-20 border-t border-line py-16 md:py-24">
      <h2 class="text-[40px] font-medium leading-[1.1] tracking-tight">{{ p.close.title }}</h2>
      <p class="mt-6 max-w-[62ch] text-muted print:mt-4">{{ p.close.body }}</p>
      <p class="no-print mt-8 flex flex-wrap items-center gap-3">
        <a
          :href="p.close.whatsapp.href"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-full border border-fg bg-fg px-5 py-2.5 font-medium text-bg transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >{{ p.close.whatsapp.label }}</a
        >
        <a
          :href="mailHref"
          class="rounded-full border border-fg px-5 py-2.5 font-medium transition-colors hover:border-accent hover:text-accent"
          >{{ p.close.cta }}</a
        >
      </p>
      <p class="mt-6 text-muted print:mt-4">
        {{ profile.name }}<br />
        WhatsApp <a :href="p.close.whatsapp.href" target="_blank" rel="noopener noreferrer" class="link whitespace-nowrap">{{ p.close.whatsapp.number }}</a><br />
        Email <a :href="mailHref" class="link">{{ profile.email }}</a>
      </p>
      <p class="mt-4 hidden text-xs text-faint print:block">{{ p.close.version }}</p>
    </section>
  </main>

  <footer class="no-print relative z-10 border-t border-line">
    <div
      class="mx-auto flex max-w-[920px] flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-faint"
    >
      <span>{{ p.close.version }}</span>
      <span class="flex gap-5">
        <a href="#agreement" class="transition-colors hover:text-accent">{{ p.agreement.title }}</a>
        <PdfButton file="/proposal.bin" :pdf="pdf" :save-as="saveAs" class="transition-colors hover:text-accent" />
        <button type="button" class="transition-colors hover:text-accent" @click="$emit('lock')">
          Lock
        </button>
      </span>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import SiteSection from "../components/SiteSection.vue";
import CartIdea from "./CartIdea.vue";
import DashboardIdea from "./DashboardIdea.vue";
import RichText from "./RichText";
import { profile } from "../content";
import { useActiveSection } from "../useActiveSection";
import { decryptPdf } from "./decrypt";
import type { Proposal, Unlocked } from "./types";

const props = defineProps<{ proposal: Proposal; pdf: Unlocked["pdf"] }>();
defineEmits<{ lock: [] }>();
const p = props.proposal;

const nav = [
  { label: "Packages", href: "#packages" },
  { label: "Scope", href: "#scope" },
  { label: "Timeline", href: "#timeline" },
  { label: "Terms", href: "#terms" },
];
const active = useActiveSection(
  {
    modules: "#packages",
    packages: "#packages",
    scope: "#scope",
    "full-look": "#scope",
    direction: "#scope",
    timeline: "#timeline",
    handover: "#timeline",
    terms: "#terms",
    contact: "#contact",
  },
  "#contact",
);

const mail = (subject: string) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;
const askHref = mail(`Question about the ${p.client} proposal`);
const enquiryHref = mail(p.enquiry.subject);

const recommended = Math.max(0, p.packages.items.findIndex((x) => x.recommended));
// On phones the scope table shows one package at a time.
const picked = ref(recommended);

const weeks = (from: number, to: number) =>
  Array.from({ length: p.timeline.weeks }, (_, i) => i + 1 >= from && i + 1 <= to);

const terms = ref<HTMLElement>();
const openTerms = ref<boolean[]>(p.terms.items.map(() => false));
const allOpen = computed(() => openTerms.value.every(Boolean));
const setAll = (open: boolean) => (openTerms.value = p.terms.items.map(() => open));

// Printed copies include every term, then the page goes back to how it was.
let beforePrint: boolean[] = [];
function expandForPrint() {
  beforePrint = [...openTerms.value];
  terms.value?.querySelectorAll("details").forEach((d) => (d.open = true));
}
function restoreAfterPrint() {
  terms.value?.querySelectorAll("details").forEach((d, i) => (d.open = beforePrint[i] ?? false));
}
onMounted(() => {
  window.addEventListener("beforeprint", expandForPrint);
  window.addEventListener("afterprint", restoreAfterPrint);
});
onBeforeUnmount(() => {
  window.removeEventListener("beforeprint", expandForPrint);
  window.removeEventListener("afterprint", restoreAfterPrint);
});

const pdfState = ref<"idle" | "busy" | "failed">("idle");
const pdfLabel = computed(
  () => ({ idle: "Download PDF", busy: "Preparing PDF", failed: "PDF failed. Try again" })[pdfState.value],
);
async function downloadPdf() {
  if (pdfState.value === "busy") return;
  pdfState.value = "busy";
  try {
    const url = URL.createObjectURL(await decryptPdf(props.pdf));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${p.client} proposal - ${profile.name}.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    pdfState.value = "idle";
  } catch {
    pdfState.value = "failed";
  }
}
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
          class="nav-link hidden hover:text-fg sm:inline"
          :class="{ 'is-active': active === n.href }"
          :aria-current="active === n.href ? 'location' : undefined"
          >{{ n.label }}</a
        >
        <button
          type="button"
          class="rounded-full bg-accent px-4 py-1.5 font-medium text-white transition-colors hover:bg-fg"
          aria-live="polite"
          @click="downloadPdf"
        >
          {{ pdfLabel }}
        </button>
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
      <p class="enter mt-6 max-w-[62ch] text-muted" style="--d: 200ms">{{ p.intro }}</p>
      <div
        class="enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-5"
        style="--d: 300ms"
      >
        <a
          href="#packages"
          class="no-print rounded-full bg-fg px-5 py-2.5 font-medium text-bg transition-colors hover:bg-accent hover:text-white"
          >{{ p.heroCta }}</a
        >
        <a :href="askHref" class="link no-print">{{ p.close.ask }}</a>
        <dl class="flex flex-wrap gap-x-8 gap-y-2">
          <div v-for="f in p.facts" :key="f.label">
            <dt class="text-xs text-faint">{{ f.label }}</dt>
            <dd class="tabular-nums">{{ f.value }}</dd>
          </div>
        </dl>
      </div>

      <div
        class="enter mt-16 grid gap-x-8 gap-y-5 border-t-2 border-fg pt-6 md:grid-cols-[1fr_1fr] print:grid-cols-2"
        style="--d: 400ms"
      >
        <div>
          <h2 class="text-muted">
            {{ p.recommendation.label }}:
            <span class="font-medium text-fg">{{ p.recommendation.name }}</span>
          </h2>
          <p class="mt-2 text-[40px] font-medium leading-tight tabular-nums tracking-tight">
            {{ p.recommendation.price }}
          </p>
          <p class="text-muted">{{ p.recommendation.priceNote }}</p>
        </div>
        <div class="max-w-[52ch] md:pt-1">
          <p>{{ p.recommendation.body }}</p>
          <p class="mt-3 text-muted">{{ p.recommendation.terms }}</p>
          <p class="mt-6">
            <a :href="enquiryHref" class="enquire">{{ p.enquiry.label }}</a>
          </p>
          <p class="mt-3 text-xs text-muted">{{ p.enquiry.body }}</p>
        </div>
      </div>
    </section>

    <SiteSection id="findings" index="01" :title="p.findings.title" wide>
      <p class="max-w-[66ch]">{{ p.findings.intro }}</p>
      <ul
        class="-mx-6 mt-10 flex snap-x scroll-px-6 gap-6 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0 print:mx-0 print:grid print:grid-cols-3 print:overflow-visible print:p-0"
      >
        <li v-for="f in p.findings.items" :key="f.title" class="w-[74vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none print:w-auto print:max-w-none">
          <img
            :src="f.image"
            :alt="f.alt"
            width="540"
            height="1080"
            class="h-auto w-full rounded-2xl border border-line"
          />
          <h3 class="mt-5 font-medium">{{ f.title }}</h3>
          <p class="mt-1 text-muted">{{ f.body }}</p>
        </li>
      </ul>
      <p class="mt-8 max-w-[66ch] text-xs text-faint">{{ p.findings.note }}</p>

      <div class="mt-14 grid break-inside-avoid items-center gap-x-8 gap-y-8 md:mt-20 md:grid-cols-2 print:mt-8 print:grid-cols-2">
        <div>
          <h3 class="font-medium">{{ p.findings.idea.title }}</h3>
          <p class="mt-2 max-w-[48ch] text-muted">{{ p.findings.idea.body }}</p>
          <p class="mt-4 max-w-[48ch] text-xs text-faint">{{ p.findings.idea.caption }}</p>
        </div>
        <CartIdea :cart="p.findings.idea.cart" class="mx-auto md:mr-0" />
      </div>
    </SiteSection>

    <SiteSection id="proof" index="02" :title="p.proof.title">
      <h3 class="font-medium">
        <a :href="p.proof.href" target="_blank" rel="noopener noreferrer" class="link">{{ p.proof.name }}</a>
      </h3>
      <p class="mt-2 max-w-[66ch] text-muted">{{ p.proof.body }}</p>
    </SiteSection>

    <SiteSection id="modules" index="03" :title="p.modules.title">
      <p class="max-w-[66ch]">{{ p.modules.intro }}</p>
      <ol class="mt-8 print:mt-4">
        <li
          v-for="(m, i) in p.modules.items"
          :key="m.name"
          class="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[200px_1fr] print:grid-cols-[170px_1fr] print:py-2"
        >
          <h3 class="font-medium">
            <span class="mr-2 tabular-nums text-accent">{{ i + 1 }}</span>{{ m.name }}
          </h3>
          <p class="text-muted">{{ m.body }}</p>
        </li>
      </ol>
      <div class="break-inside-avoid border-t-2 border-fg pt-5">
        <h3 class="font-medium">{{ p.modules.flexTitle }}</h3>
        <p class="mt-2 max-w-[66ch]">{{ p.modules.flex }}</p>
      </div>
    </SiteSection>

    <SiteSection id="packages" index="04" :title="p.packages.title" wide>
      <p class="max-w-[62ch]">{{ p.packages.intro }}</p>
      <!-- Rows stack on phones; the roles keep it a table for screen readers. -->
      <table role="table" class="mt-8 block w-full border-collapse text-left md:table print:table">
        <thead role="rowgroup" class="sr-only md:not-sr-only md:table-header-group print:not-sr-only print:!table-header-group">
          <tr role="row" class="border-y border-fg">
            <th role="columnheader" scope="col" class="w-[17%] py-3 pl-0 pr-4 font-medium">{{ p.packages.columns.name }}</th>
            <th role="columnheader" scope="col" class="px-4 py-3 font-medium">{{ p.packages.columns.covers }}</th>
            <th role="columnheader" scope="col" class="w-[16%] px-4 py-3 font-medium">{{ p.packages.columns.duration }}</th>
            <th role="columnheader" scope="col" class="w-[21%] py-3 pl-4 pr-0 text-right font-medium">{{ p.packages.columns.price }}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" class="block border-t border-fg md:table-row-group md:border-t-0 print:table-row-group print:border-t-0">
          <tr
            v-for="pkg in p.packages.items"
            :key="pkg.name"
            role="row"
            class="grid grid-cols-[1fr_auto] gap-x-4 border-b border-line py-5 align-top md:table-row md:py-0 print:table-row"
          >
            <th role="rowheader" scope="row" class="p-0 font-medium md:py-5 md:pr-4 print:py-4 print:pr-4">
              {{ pkg.name }}
              <span v-if="pkg.recommended" class="block text-xs font-normal text-muted">Recommended</span>
            </th>
            <td role="cell" class="order-3 col-span-2 mt-2 p-0 md:px-4 md:py-5 print:px-4 print:py-4">
              {{ pkg.body }}
              <span class="mt-2 block text-muted">{{ pkg.modules }}</span>
            </td>
            <td role="cell" class="order-4 col-span-2 mt-2 whitespace-nowrap p-0 tabular-nums text-muted md:px-4 md:py-5 md:text-fg print:px-4 print:py-4 print:text-fg">
              {{ pkg.duration }}
            </td>
            <td role="cell" class="p-0 text-right font-medium tabular-nums md:py-5 md:pl-4 print:py-4 print:pl-4">
              {{ pkg.price }}
              <span class="mt-1 block whitespace-nowrap text-xs font-normal text-muted">
                {{ pkg.start }}<br />{{ pkg.completion }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <dl class="mt-12">
        <div
          v-for="t in p.packages.terms"
          :key="t.label"
          class="grid break-inside-avoid gap-x-8 gap-y-1 border-t border-line py-3.5 last:border-b md:grid-cols-[168px_1fr] print:grid-cols-[150px_1fr] print:py-2.5"
        >
          <dt class="font-medium">{{ t.label }}</dt>
          <dd class="max-w-[66ch] text-muted">{{ t.value }}</dd>
        </div>
      </dl>
      <div class="mt-10 break-inside-avoid">
        <p class="max-w-[62ch]">{{ p.enquiry.body }}</p>
        <p class="mt-4">
          <a :href="enquiryHref" class="enquire">{{ p.enquiry.label }}</a>
        </p>
        <p class="mt-3 text-xs text-muted">{{ p.enquiry.note }}</p>
      </div>
    </SiteSection>

    <SiteSection id="scope" index="05" :title="p.scope.title" wide>
      <div
        class="no-print sticky top-14 z-10 -mx-6 grid grid-cols-3 border-b border-line bg-bg px-6 md:hidden"
        role="group"
        aria-label="Package shown"
      >
        <button
          v-for="(pkg, i) in p.packages.items"
          :key="pkg.name"
          type="button"
          class="-mb-px border-b-2 py-3 text-left transition-colors"
          :class="picked === i ? 'border-accent font-medium' : 'border-transparent text-muted'"
          :aria-pressed="picked === i"
          @click="picked = i"
        >
          {{ pkg.name.replace(/^The /, "") }}
        </button>
      </div>
      <table class="w-full table-fixed border-collapse text-left">
        <thead class="hidden md:table-header-group print:table-header-group">
          <tr>
            <th
              scope="col"
              class="sticky top-14 w-[25%] border-b border-fg bg-bg py-4 pr-4 font-medium print:static"
            >
              {{ p.scope.firstColumn }}
            </th>
            <th
              v-for="pkg in p.packages.items"
              :key="pkg.name"
              scope="col"
              class="sticky top-14 border-b border-fg bg-bg px-4 py-4 font-medium print:static print:px-3"
              :class="{ 'text-accent': pkg.recommended }"
            >
              {{ pkg.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in p.scope.rows" :key="row.label" class="border-b border-line align-top">
            <th scope="row" class="py-3.5 pr-4 font-normal text-muted md:text-fg print:py-2.5 print:text-fg">
              {{ row.label }}
            </th>
            <td
              v-for="(value, i) in row.values"
              :key="i"
              class="py-3.5 tabular-nums md:px-4 print:px-3 print:py-2.5"
              :class="[
                i === picked ? '' : 'hidden md:table-cell print:table-cell',
                p.packages.items[i]?.recommended ? '' : 'md:text-muted',
              ]"
            >
              <template v-if="value === '—'">
                <span aria-hidden="true">—</span><span class="sr-only">Not included</span>
              </template>
              <template v-else>{{ value }}</template>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="mt-12 grid break-inside-avoid gap-x-8 gap-y-3 md:grid-cols-2 print:mt-6 print:grid-cols-[168px_1fr]">
        <h3 class="font-medium">{{ p.scope.allTitle }}</h3>
        <ul class="space-y-1.5">
          <li
            v-for="a in p.scope.all"
            :key="a"
            class="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
          >
            {{ a }}
          </li>
        </ul>
      </div>
      <div class="mt-12 grid break-inside-avoid gap-x-8 gap-y-3 md:grid-cols-2 print:mt-6 print:grid-cols-[168px_1fr]">
        <h3 class="max-w-[30ch] font-medium">{{ p.scope.noteTitle }}</h3>
        <p class="text-muted">{{ p.scope.note }}</p>
      </div>
    </SiteSection>

    <SiteSection id="full-look" index="06" :title="p.fullLook.title" wide>
      <p class="max-w-[66ch]">{{ p.fullLook.intro }}</p>
      <div class="mt-10 grid break-inside-avoid items-start gap-x-12 gap-y-10 md:grid-cols-2 print:mt-6 print:grid-cols-2 print:gap-x-8">
        <dl class="space-y-6">
          <div v-for="point in p.fullLook.points" :key="point.title">
            <dt class="font-medium">{{ point.title }}</dt>
            <dd class="mt-1 text-muted">{{ point.body }}</dd>
          </div>
        </dl>
        <figure class="m-0">
          <DashboardIdea :dashboard="p.fullLook.dashboard" />
          <figcaption class="mt-3 text-xs text-faint">{{ p.fullLook.caption }}</figcaption>
        </figure>
      </div>

      <div class="version mt-14 print:mt-6 border-t-2 border-fg pt-6">
        <h3 class="font-medium">{{ p.fullLook.version.title }}</h3>
        <p class="mt-1 max-w-[66ch]">{{ p.fullLook.version.intro }}</p>
        <div class="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2 print:grid-cols-2 print:gap-x-8">
          <div v-for="g in p.fullLook.version.groups" :key="g.title">
            <h4 class="border-b border-line pb-3 font-medium">{{ g.title }}</h4>
            <ul class="mt-3 space-y-2">
              <li
                v-for="item in g.items"
                :key="item"
                class="relative pl-5 text-muted before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
              >
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>
      <dl class="mt-10 print:mt-5">
        <div
          v-for="n in p.fullLook.version.notes"
          :key="n.title"
          class="grid break-inside-avoid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[168px_1fr] print:grid-cols-[168px_1fr] print:py-2.5"
        >
          <dt class="font-medium">{{ n.title }}</dt>
          <dd class="max-w-[66ch] text-muted">{{ n.body }}</dd>
        </div>
        <div
          class="grid break-inside-avoid gap-x-8 gap-y-1 border-t border-line py-4 md:grid-cols-[168px_1fr] print:grid-cols-[168px_1fr] print:py-2.5"
        >
          <dt class="font-medium">{{ p.fullLook.checks.title }}</dt>
          <dd class="max-w-[66ch] text-muted">
            <ul class="space-y-2 print:space-y-1">
              <li
                v-for="c in p.fullLook.checks.items"
                :key="c"
                class="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
              >
                {{ c }}
              </li>
            </ul>
          </dd>
        </div>
      </dl>
      <div class="break-inside-avoid border-t border-line pt-6">
        <h3 class="font-medium">{{ p.fullLook.nextTitle }}</h3>
        <p class="mt-2 max-w-[66ch] text-muted">{{ p.fullLook.next }}</p>
      </div>
    </SiteSection>

    <SiteSection id="direction" index="07" :title="p.direction.title">
      <p class="max-w-[66ch]">{{ p.direction.body }}</p>
      <ol class="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <li v-for="(j, i) in p.direction.journey" :key="j.title" class="border-t border-line pt-4">
          <h3 class="font-medium">
            <span class="mr-2 tabular-nums text-accent">{{ i + 1 }}</span>{{ j.title }}
          </h3>
          <p class="mt-1 text-muted">{{ j.body }}</p>
        </li>
      </ol>
      <p class="mt-10 max-w-[66ch] text-muted">{{ p.direction.note }}</p>
      <p class="mt-4 max-w-[66ch] text-muted"><RichText :text="p.direction.references" /></p>
    </SiteSection>

    <SiteSection id="timeline" index="08" :title="p.timeline.title">
      <p class="max-w-[66ch]">{{ p.timeline.intro }}</p>
      <ol class="mt-10">
        <li v-for="(m, i) in p.timeline.items" :key="m.title" class="pb-10 print:pb-7">
          <div class="flex gap-1" aria-hidden="true">
            <span
              v-for="(on, w) in weeks(m.from, m.to)"
              :key="w"
              class="h-1 flex-1 rounded-full"
              :class="on ? 'bg-accent' : 'bg-line'"
              style="print-color-adjust: exact; -webkit-print-color-adjust: exact"
            />
          </div>
          <div class="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 class="font-medium">{{ i + 1 }}. {{ m.title }}</h3>
            <span class="text-muted">{{ m.target }}</span>
          </div>
          <dl class="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div>
              <dt class="text-xs text-faint">{{ p.timeline.reviewLabel }}</dt>
              <dd class="mt-1 text-muted">{{ m.review }}</dd>
            </div>
            <div>
              <dt class="text-xs text-faint">{{ p.timeline.needLabel }}</dt>
              <dd class="mt-1 text-muted">{{ m.need }}</dd>
            </div>
          </dl>
        </li>
      </ol>
      <p class="max-w-[66ch] border-t border-line pt-6 text-muted">{{ p.timeline.note }}</p>
    </SiteSection>

    <SiteSection id="handover" index="09" :title="p.handover.title">
      <ul class="space-y-3 print:space-y-1.5">
        <li
          v-for="item in p.handover.items"
          :key="item"
          class="relative max-w-[66ch] pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent"
        >
          {{ item }}
        </li>
      </ul>
      <h3 class="mt-12 font-medium">{{ p.handover.supportTitle }}</h3>
      <p v-for="s in p.handover.support" :key="s" class="mt-3 max-w-[66ch] text-muted">{{ s }}</p>
    </SiteSection>

    <SiteSection id="terms" index="10" :title="p.terms.title">
      <dl class="mb-12">
        <div
          v-for="t in p.terms.summary"
          :key="t.label"
          class="grid gap-x-6 gap-y-1 border-t border-line py-3.5 first:border-t-0 first:pt-0 sm:grid-cols-[136px_1fr]"
        >
          <dt class="font-medium">{{ t.label }}</dt>
          <dd class="text-muted">{{ t.value }}</dd>
        </div>
      </dl>
      <div class="flex flex-wrap items-start justify-between gap-x-8 gap-y-3">
        <p class="max-w-[44ch]">{{ p.terms.intro }}</p>
        <button type="button" class="link no-print" @click="setAll(!allOpen)">
          {{ allOpen ? "Close all" : "Open all" }}
        </button>
      </div>
      <div ref="terms" class="terms mt-8 border-b border-line">
        <details
          v-for="(t, i) in p.terms.items"
          :key="t.q"
          :open="openTerms[i]"
          class="border-t border-line"
          @toggle="openTerms[i] = ($event.target as HTMLDetailsElement).open"
        >
          <summary class="flex items-baseline justify-between gap-6 py-4 transition-colors hover:text-accent">
            <h3 class="font-medium">{{ t.q }}</h3>
            <span class="sign no-print text-accent" aria-hidden="true">+</span>
          </summary>
          <div class="max-w-[68ch] space-y-3 pb-7 pr-6 text-muted">
            <p v-for="a in t.a" :key="a"><RichText :text="a" /></p>
          </div>
        </details>
      </div>
    </SiteSection>

    <section id="contact" class="scroll-mt-20 border-t border-line py-16 md:py-24">
      <h2 class="text-[40px] font-medium leading-[1.1] tracking-tight">{{ p.close.title }}</h2>
      <ol class="mt-8 print:mt-5">
        <li v-for="(step, i) in p.close.steps" :key="step" class="flex gap-4 border-t border-line py-4 print:py-2.5">
          <span class="tabular-nums text-accent">{{ i + 1 }}</span>
          <span class="max-w-[66ch]">{{ step }}</span>
        </li>
      </ol>
      <p class="border-t border-line pt-6 text-muted">{{ p.close.note }}</p>
      <p class="mt-4 text-muted">
        {{ profile.name }}, <a :href="askHref" class="link">{{ profile.email }}</a>
      </p>
      <p class="mt-4 hidden text-xs text-faint print:block">{{ p.close.version }}</p>
    </section>
  </main>

  <footer class="no-print relative z-10 border-t border-line">
    <div
      class="mx-auto flex max-w-[920px] flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-faint"
    >
      <span>{{ p.close.version }}</span>
      <span class="no-print flex gap-5">
        <button type="button" class="transition-colors hover:text-accent" @click="downloadPdf">
          {{ pdfLabel }}
        </button>
        <button type="button" class="transition-colors hover:text-accent" @click="$emit('lock')">
          Lock
        </button>
      </span>
    </div>
  </footer>
</template>

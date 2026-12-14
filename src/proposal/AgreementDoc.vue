<script setup lang="ts">
import PdfButton from "./PdfButton.vue";
import { profile } from "../content";
import type { Proposal, Unlocked } from "./types";

const props = defineProps<{ proposal: Proposal; pdf: Unlocked["pdfs"]["agreement"] }>();
const a = props.proposal.agreement;
</script>

<template>
  <header class="no-print sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
    <nav class="mx-auto flex h-14 max-w-[920px] items-center justify-between gap-4 px-6" aria-label="Agreement">
      <a href="#working" class="link">{{ a.back }}</a>
      <PdfButton
        file="/agreement.bin"
        :pdf="pdf"
        :save-as="`${proposal.client} working agreement - ${profile.name}.pdf`"
        class="shrink-0 rounded-full bg-accent px-4 py-1.5 font-medium text-white transition-colors hover:bg-fg"
      />
    </nav>
  </header>

  <main id="agreement-text" class="relative z-10 mx-auto max-w-[920px] px-6 pb-24">
    <header class="pb-12 pt-14 md:pt-24 print:pb-6 print:pt-0">
      <span class="tora-mark mb-6 !hidden h-9 w-9 print:!inline-block" aria-hidden="true" />
      <p class="text-muted">{{ a.kind }}</p>
      <h1 tabindex="-1" class="mt-4 text-[40px] font-medium leading-[1.1] tracking-tight outline-none">{{ a.title }}</h1>
      <p class="mt-6 max-w-[66ch]">{{ a.intro }}</p>
      <p class="mt-3 text-xs text-faint">{{ a.status }}</p>
    </header>
    <ol>
      <li
        v-for="(item, i) in a.items"
        :key="item.title"
        class="grid gap-x-8 gap-y-2 border-t border-line py-7 md:grid-cols-[200px_1fr] print:grid-cols-[150px_1fr] print:py-4"
      >
        <h2 class="font-medium">
          <span class="mr-2 tabular-nums text-accent">{{ i + 1 }}</span>{{ item.title }}
        </h2>
        <div class="max-w-[68ch] space-y-3 text-muted print:space-y-2">
          <p v-for="text in item.body" :key="text">{{ text }}</p>
        </div>
      </li>
    </ol>
    <p class="border-t border-line pt-7 text-muted">
      {{ profile.name }}, <a :href="`mailto:${profile.email}`" class="link">{{ profile.email }}</a>
    </p>
  </main>
</template>

<script setup lang="ts">
import type { PairIdea } from "./types";

// A sketch of the two versions a test could compare. Nothing in it works.
defineProps<{ pair: PairIdea }>();
</script>

<template>
  <div class="grid gap-8 sm:grid-cols-2">
    <div>
      <p class="text-xs text-faint">{{ pair.own.label }}</p>
      <h3 class="font-medium">{{ pair.own.title }}</h3>
      <div class="sketch mt-3" role="img" :aria-label="`${pair.own.title}. ${pair.own.heading}. ${pair.own.footer}.`">
        <p class="heading">{{ pair.own.heading }}</p>
        <ul class="grid grid-cols-2 gap-3 py-4">
          <li v-for="b in pair.own.bags" :key="b.name" class="text-center text-xs">
            <img :src="b.image" alt="" class="mx-auto h-16 w-full object-contain" />
            <p class="mt-1.5">{{ b.name }}</p>
            <p class="mt-1.5 border border-fg py-1" :class="{ chosen: b.chosen }">
              {{ b.chosen ? pair.own.added : pair.own.add }}
            </p>
          </li>
        </ul>
        <p class="footer">{{ pair.own.footer }}</p>
      </div>
    </div>
    <div>
      <p class="text-xs text-faint">{{ pair.suggested.label }}</p>
      <h3 class="font-medium">{{ pair.suggested.title }}</h3>
      <div
        class="sketch mt-3"
        role="img"
        :aria-label="`${pair.suggested.title}. ${pair.suggested.heading}. ${pair.suggested.actions}. ${pair.suggested.footer}.`"
      >
        <p class="heading">{{ pair.suggested.heading }}</p>
        <ul class="grow space-y-3 py-4">
          <li v-for="s in pair.suggested.pairs" :key="s.name" class="border border-fg p-3 text-xs">
            <div class="flex items-center gap-3">
              <template v-for="(b, i) in s.bags" :key="b.name">
                <span v-if="i" aria-hidden="true">+</span>
                <img :src="b.image" alt="" class="h-14 min-w-0 flex-1 object-contain" />
              </template>
            </div>
            <p class="mt-2 font-medium">{{ s.name }}</p>
            <p class="text-muted">{{ s.bags.map((b) => b.name).join(" and ") }}</p>
            <p class="mt-1 underline underline-offset-2">{{ pair.suggested.actions }}</p>
          </li>
        </ul>
        <p class="footer">{{ pair.suggested.footer }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid > div {
  display: flex;
  flex-direction: column;
}
.sketch {
  display: flex;
  flex: 1;
  flex-direction: column;
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 20px;
  background: #efefef;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.sketch img {
  mix-blend-mode: multiply;
}
.heading {
  border-bottom: 1px solid var(--line);
  padding-bottom: 12px;
  font-weight: 500;
}
.footer {
  margin-top: auto;
  border-top: 1px solid var(--line);
  padding-top: 12px;
  text-align: center;
}
.chosen {
  background: var(--fg);
  color: #fff;
}
</style>

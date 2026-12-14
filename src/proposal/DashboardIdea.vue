<script setup lang="ts">
import type { DashboardIdea } from "./types";

// A picture of a possible dashboard. Nothing in it works.
defineProps<{ dashboard: DashboardIdea }>();
</script>

<template>
  <div class="board rounded-2xl border border-line p-5 sm:p-6">
    <p class="font-medium">{{ dashboard.title }}</p>
    <dl class="mt-4 grid grid-cols-2 gap-5">
      <div v-for="s in dashboard.stats" :key="s.label" class="flex flex-col">
        <dt class="order-2 text-xs text-muted">{{ s.label }}</dt>
        <dd class="text-[40px] font-medium leading-tight tabular-nums tracking-tight">{{ s.value }}</dd>
      </div>
    </dl>

    <p class="mt-6 border-t border-line pt-4 font-medium">{{ dashboard.stockTitle }}</p>
    <ul class="mt-3 space-y-3">
      <li v-for="s in dashboard.stock" :key="s.name">
        <div class="flex justify-between gap-4">
          <span>{{ s.name }}</span>
          <span class="tabular-nums text-muted">{{ s.left }}</span>
        </div>
        <div class="mt-1.5 h-1 rounded-full bg-line" aria-hidden="true">
          <div class="h-1 rounded-full bg-accent" :style="{ width: `${s.level}%` }" />
        </div>
      </li>
    </ul>

    <p class="mt-6 border-t border-line pt-4 font-medium">{{ dashboard.promoTitle }}</p>
    <ul class="mt-3 space-y-3">
      <li v-for="promo in dashboard.promos" :key="promo.name" class="flex items-center justify-between gap-4">
        <div>
          <p>{{ promo.name }}</p>
          <p class="text-xs text-muted">{{ promo.when }}</p>
        </div>
        <span
          class="flex h-5 w-9 shrink-0 rounded-full p-0.5"
          :class="promo.on ? 'justify-end bg-accent' : 'bg-faint'"
          aria-hidden="true"
        >
          <span class="knob h-4 w-4 rounded-full" />
        </span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.board {
  background: #fff;
}
.board,
.board * {
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.knob {
  background: #fff;
}
</style>

<script setup lang="ts">
import type { DashboardIdea } from "./types";

// A picture of a possible dashboard. It's view-only, so it shows no controls.
defineProps<{ dashboard: DashboardIdea }>();
</script>

<template>
  <div class="board rounded-2xl border border-line p-5 sm:p-6">
    <div class="flex items-baseline justify-between gap-4">
      <p class="font-medium">{{ dashboard.title }}</p>
      <p class="text-xs text-muted">{{ dashboard.note }}</p>
    </div>
    <p class="text-xs text-muted">{{ dashboard.period }}</p>
    <dl class="mt-4 grid grid-cols-3 gap-3">
      <div v-for="s in dashboard.stats" :key="s.label" class="flex flex-col">
        <dt class="order-2 text-xs text-muted">{{ s.label }}</dt>
        <dd class="text-[40px] font-medium leading-tight tabular-nums tracking-tight">{{ s.value }}</dd>
      </div>
    </dl>

    <table class="mt-6 w-full border-t border-line text-left">
      <thead>
        <tr>
          <th scope="col" class="pb-1 pl-0 pt-4 font-medium">{{ dashboard.stockTitle }}</th>
          <th scope="col" class="w-14 pb-1 pr-0 pt-4 text-right text-xs font-normal text-muted">{{ dashboard.soldLabel }}</th>
          <th scope="col" class="w-14 pb-1 pr-0 pt-4 text-right text-xs font-normal text-muted">{{ dashboard.leftLabel }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="s in dashboard.stock" :key="s.name">
          <th scope="row" class="py-1 pl-0 font-normal">{{ s.name }}</th>
          <td class="py-1 pr-0 text-right tabular-nums text-muted">{{ s.sold }}</td>
          <td class="py-1 pr-0 text-right tabular-nums">{{ s.left }}</td>
        </tr>
      </tbody>
    </table>

    <p class="mt-5 border-t border-line pt-4 font-medium">{{ dashboard.promoTitle }}</p>
    <ul class="mt-3 space-y-3">
      <li v-for="promo in dashboard.promos" :key="promo.name" class="flex items-center justify-between gap-4">
        <div>
          <p>{{ promo.name }}</p>
          <p class="text-xs text-muted">{{ promo.when }}</p>
        </div>
        <span
          class="shrink-0 rounded-full border px-2.5 py-0.5 text-xs"
          :class="promo.on ? 'border-accent text-accent' : 'border-line text-muted'"
          >{{ promo.status }}</span
        >
      </li>
    </ul>
  </div>
</template>

<style scoped>
.board {
  background: #fff;
}
</style>

<script setup lang="ts">
import type { Item } from "../content";
defineProps<{ item: Item }>();
</script>

<template>
  <article v-reveal class="reveal border-t border-line py-7 first:border-t-0 first:pt-0">
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 class="font-medium">{{ item.title }}</h3>
      <span v-if="item.meta" class="label">{{ item.meta }}</span>
    </div>
    <p class="mt-2 text-muted">{{ item.body }}</p>
    <ul v-if="item.points" class="mt-3 space-y-1.5">
      <li
        v-for="point in item.points"
        :key="point"
        class="relative pl-5 text-muted before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2.5 before:bg-accent"
      >
        {{ point }}
      </li>
    </ul>
    <div
      v-if="item.tags || item.href"
      class="mt-4 flex flex-wrap items-center gap-2"
    >
      <span v-for="tag in item.tags" :key="tag" class="tag">{{ tag }}</span>
      <a
        v-if="item.href"
        :href="item.href"
        target="_blank"
        rel="noopener noreferrer"
        class="link ml-auto font-mono text-xs"
      >
        {{ item.hrefLabel ?? "Visit" }} ↗
      </a>
    </div>
  </article>
</template>

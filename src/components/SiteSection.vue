<script setup lang="ts">
// wide: the heading sits above the content instead of beside it.
defineProps<{ id: string; index: string; title: string; wide?: boolean }>();
</script>

<template>
  <section
    :id="id"
    class="scroll-mt-20 border-t border-line py-14 md:py-20"
    :class="{ 'md:grid md:grid-cols-[168px_1fr] md:gap-8': !wide }"
  >
    <header class="mb-6" :class="{ 'md:mb-0': !wide }">
      <div v-reveal class="reveal" :class="{ 'md:sticky md:top-24': !wide }">
        <span class="label text-accent" style="color: var(--accent)">{{
          index
        }}</span>
        <h2 class="mt-1 font-medium">{{ title }}</h2>
      </div>
    </header>
    <div class="min-w-0">
      <slot />
    </div>
  </section>
</template>

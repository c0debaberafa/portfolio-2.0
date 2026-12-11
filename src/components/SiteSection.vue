<script setup lang="ts">
defineProps<{ id: string; index: string; title: string }>();
</script>

<template>
  <section
    :id="id"
    class="scroll-mt-20 border-t border-line py-14 md:grid md:grid-cols-[168px_1fr] md:gap-8 md:py-20"
  >
    <header class="mb-6 md:mb-0">
      <div v-reveal class="reveal md:sticky md:top-24">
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

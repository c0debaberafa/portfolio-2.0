<script setup lang="ts">
import type { CartIdea } from "./types";

// A picture of a possible cart, in the store's own plain style. Nothing in it works.
defineProps<{ cart: CartIdea }>();
</script>

<template>
  <div
    role="img"
    :aria-label="`${cart.title}: ${cart.item.name}, ${cart.item.price}. ${cart.prompt}.`"
    class="cart w-full max-w-[340px] rounded-2xl border border-line p-5"
  >
    <p class="border-b border-line pb-3 uppercase tracking-wide">{{ cart.title }}</p>
    <div class="flex items-center gap-4 py-5">
      <img :src="cart.item.image" alt="" class="h-20 w-20 object-contain" />
      <div>
        <p class="uppercase tracking-wide">{{ cart.item.name }}</p>
        <p class="text-muted">{{ cart.item.price }}</p>
        <p class="text-xs text-muted">{{ cart.item.detail }}</p>
      </div>
    </div>
    <div class="border-2 border-accent p-3">
      <p class="font-medium">{{ cart.prompt }}</p>
      <ul class="mt-3 grid grid-cols-3 gap-2">
        <li v-for="o in cart.options" :key="o.name" class="text-center text-xs">
          <img :src="o.image" alt="" class="mx-auto h-16 w-full object-contain" />
          <p class="mt-1.5 truncate">{{ o.name }}</p>
          <p class="mt-1.5 border border-fg py-1">{{ cart.add }}</p>
        </li>
      </ul>
    </div>
    <p class="checkout mt-6 py-3 text-center uppercase tracking-[0.12em] tabular-nums">
      {{ cart.checkout }} {{ cart.total }}
    </p>
  </div>
</template>

<style scoped>
.cart {
  background: #efefef;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}
.cart img {
  mix-blend-mode: multiply;
}
.checkout {
  background: #92362c;
  color: #fff;
}
</style>

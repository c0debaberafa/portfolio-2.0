<script setup lang="ts">
import { computed, ref } from "vue";
import { decryptPdf } from "./decrypt";
import type { PdfKey } from "./types";

const props = defineProps<{ file: string; pdf: PdfKey; saveAs: string }>();

const state = ref<"idle" | "busy" | "failed">("idle");
const label = computed(
  () => ({ idle: "Download PDF", busy: "Preparing PDF", failed: "PDF failed. Try again" })[state.value],
);
async function download() {
  if (state.value === "busy") return;
  state.value = "busy";
  try {
    const url = URL.createObjectURL(await decryptPdf(props.file, props.pdf));
    const a = document.createElement("a");
    a.href = url;
    a.download = props.saveAs;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    state.value = "idle";
  } catch {
    state.value = "failed";
  }
}
</script>

<template>
  <button type="button" aria-live="polite" @click="download">{{ label }}</button>
</template>

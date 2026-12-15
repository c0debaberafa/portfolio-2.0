<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import ParticleField from "../components/ParticleField.vue";
import AgreementDoc from "./AgreementDoc.vue";
import ProposalDoc from "./ProposalDoc.vue";
import { decrypt } from "./decrypt";
import { profile } from "../content";
import type { Unlocked } from "./types";

// Remembered for this tab only, so a refresh doesn't ask again.
const KEY = "proposal-password";
const REPORTED = "proposal-reported";
// The client is only named in the tab once the proposal is open.
const lockedTitle = document.title;

const unlocked = ref<Unlocked | null>(null);
const visible = ref(false);
const password = ref("");
const error = ref("");
const busy = ref(true);
const input = ref<HTMLInputElement>();

// #agreement opens the working agreement; every other link is in the proposal.
const hash = ref(location.hash);
const showAgreement = computed(() => hash.value === "#agreement");
const onHash = () => (hash.value = location.hash);
onMounted(() => window.addEventListener("hashchange", onHash));
onBeforeUnmount(() => window.removeEventListener("hashchange", onHash));

watch([unlocked, showAgreement], async ([open, agreement], [wasOpen]) => {
  if (!open) return;
  document.title = agreement ? open.proposal.agreement.pageTitle : open.proposal.pageTitle;
  // Swapping documents loses the browser's own jump to the link, so do it here.
  await nextTick();
  const target = !agreement && hash.value ? document.getElementById(hash.value.slice(1)) : null;
  if (target) target.scrollIntoView({ behavior: "instant" });
  else if (agreement || wasOpen) window.scrollTo({ top: 0, behavior: "instant" });
  if (agreement) document.querySelector<HTMLElement>("main h1")?.focus({ preventScroll: true });
});

async function unlock(candidate: string) {
  busy.value = true;
  error.value = "";
  try {
    unlocked.value = await decrypt(candidate);
    if (unlocked.value) {
      sessionStorage.setItem(KEY, candidate);
      reportOpen(unlocked.value.openToken);
    }
    return !!unlocked.value;
  } finally {
    busy.value = false;
  }
}

// Emails me once per tab, from the live site only (see api/proposal-opened.js).
// It must never get in the way of reading, so failures are ignored.
function reportOpen(token: string) {
  if (!import.meta.env.PROD || sessionStorage.getItem(REPORTED)) return;
  sessionStorage.setItem(REPORTED, "1");
  fetch("/api/proposal-opened", { method: "POST", body: token, keepalive: true }).catch(() => {});
}

async function submit() {
  if (busy.value) return;
  if (!password.value.trim()) {
    error.value = "Enter the password to open the proposal.";
  } else if (await unlock(password.value)) {
    return;
  } else {
    error.value = "That password doesn’t match. Check it and try again.";
  }
  await nextTick();
  input.value?.select();
}

onMounted(async () => {
  const saved = sessionStorage.getItem(KEY);
  if (saved && (await unlock(saved))) return;
  sessionStorage.removeItem(KEY);
  busy.value = false;
  await nextTick();
  input.value?.focus();
});

function lock() {
  sessionStorage.removeItem(KEY);
  password.value = "";
  document.title = lockedTitle;
  unlocked.value = null;
  window.scrollTo(0, 0);
}
</script>

<template>
  <ParticleField />
  <AgreementDoc
    v-if="unlocked && showAgreement"
    :proposal="unlocked.proposal"
    :pdf="unlocked.pdfs.agreement"
  />
  <ProposalDoc
    v-else-if="unlocked"
    :proposal="unlocked.proposal"
    :pdf="unlocked.pdfs.proposal"
    @lock="lock"
  />

  <main
    v-else
    class="relative z-10 mx-auto flex min-h-[100svh] max-w-[400px] flex-col justify-center px-6 py-16"
  >
    <a href="/" class="self-start" :aria-label="`${profile.name}, home`">
      <span class="tora-mark h-10 w-10" aria-hidden="true" />
    </a>
    <h1 class="mt-8 text-[40px] font-medium leading-[1.1] tracking-tight">Private proposal</h1>
    <p class="mt-4 text-muted">Enter the password you were sent to open it.</p>
    <form class="mt-8" novalidate @submit.prevent="submit">
      <div class="flex items-baseline justify-between">
        <label for="password" class="font-medium">Password</label>
        <button type="button" class="link text-muted" aria-controls="password" @click="visible = !visible">
          {{ visible ? "Hide" : "Show" }}
        </button>
      </div>
      <div class="mt-2 flex gap-2">
        <input
          id="password"
          ref="input"
          v-model="password"
          :type="visible ? 'text' : 'password'"
          autocomplete="current-password"
          autocapitalize="none"
          spellcheck="false"
          class="h-12 min-w-0 flex-1 rounded-full border border-faint bg-transparent px-5 font-mono text-base"
          :aria-invalid="!!error"
          aria-describedby="password-error"
        />
        <button
          type="submit"
          class="h-12 rounded-full bg-fg px-6 font-medium text-bg transition-colors hover:bg-accent hover:text-white"
          :aria-busy="busy"
        >
          {{ busy ? "Opening" : "Open" }}
        </button>
      </div>
      <p id="password-error" role="alert" class="mt-3 min-h-[1.65em] text-accent">{{ error }}</p>
    </form>
    <p class="mt-6 text-muted">
      Don’t have it?
      <a class="link" :href="`mailto:${profile.email}?subject=Proposal%20password`">Email me</a>.
    </p>
    <p class="mt-3 text-xs text-faint">I’m notified when the proposal is opened, with an approximate location.</p>
  </main>
</template>

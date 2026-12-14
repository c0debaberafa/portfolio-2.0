import type { Proposal } from "./types";
import payload from "./payload.json";

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));

// Forgives capitals, spaces and dashes. Must match scripts/encrypt-proposal.mjs.
const normalise = (s: string) => s.toLowerCase().replace(/[\s-]/g, "");

// Returns null when the password is wrong (AES-GCM refuses to decrypt).
export async function decrypt(password: string): Promise<Proposal | null> {
  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(normalise(password)),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", hash: "SHA-256", salt: bytes(payload.salt), iterations: payload.iterations },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
  try {
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: bytes(payload.iv) },
      key,
      bytes(payload.data),
    );
    return JSON.parse(new TextDecoder().decode(plain)) as Proposal;
  } catch {
    return null;
  }
}

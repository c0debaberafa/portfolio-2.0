// Encrypts private/proposal.mjs into src/proposal/payload.json.
//
// This repo and the built site are public, so the proposal is only ever
// committed encrypted; the browser decrypts it with the password.
//
//   private/proposal.mjs   the text (git-ignored)
//   private/password.txt   the password (git-ignored, generated if missing)
//
// Run `npm run proposal` after changing either one, then commit payload.json.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomInt, webcrypto as crypto } from "node:crypto";

const file = (path) => new URL(`../${path}`, import.meta.url);
const passwordFile = file("private/password.txt");
// Must match normalise() in src/proposal/decrypt.ts.
const normalise = (s) => s.toLowerCase().replace(/[\s-]/g, "");
const ITERATIONS = 600_000;

if (!existsSync(passwordFile)) {
  // Three groups of four, without look-alike characters: about 59 bits.
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  const group = () => Array.from({ length: 4 }, () => chars[randomInt(chars.length)]).join("");
  writeFileSync(passwordFile, `${group()}-${group()}-${group()}\n`, { mode: 0o600 });
  console.log("Generated a new password in private/password.txt");
}

const password = normalise(readFileSync(passwordFile, "utf8"));
if (password.length < 12) {
  console.error("Use a password of at least 12 letters and numbers: the encrypted file is public, so a short one can be guessed offline.");
  process.exit(1);
}

const { default: proposal } = await import(file("private/proposal.mjs"));
const columns = proposal.packages.items.length;
for (const row of proposal.scope.rows) {
  if (row.values.length !== columns) throw new Error(`"${row.label}" needs ${columns} values`);
}

const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
  base,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"],
);
const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(proposal)));

const b64 = (bytes) => Buffer.from(bytes).toString("base64");
writeFileSync(
  file("src/proposal/payload.json"),
  JSON.stringify({ iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) }) + "\n",
);
console.log("Wrote src/proposal/payload.json");

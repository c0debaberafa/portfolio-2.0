// Encrypts private/proposal.mjs, and PDFs of the finished proposal and working
// agreement, for publishing.
//
// This repo and the built site are public, so the proposal is only ever
// committed encrypted; the browser decrypts it with the password.
//
//   private/proposal.mjs      the text of both (git-ignored)
//   private/password.txt      the password (git-ignored)
//   private/open-token.txt    lets an opened proposal send me an alert (git-ignored, made here)
//   private/*.pdf             the PDFs, to check or email (git-ignored)
//   src/proposal/payload.json the encrypted text (committed)
//   public/{proposal,agreement}.bin  the encrypted PDFs (committed)
//   api/_open-token-hash.js   the hash the alert checks that token against (committed)
//
// Run `npm run proposal` after changing the text, password or page design.
// Needs Google Chrome, which prints the PDF.
import { spawn } from "node:child_process";
import { createHash, webcrypto as crypto } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = new URL("../", import.meta.url);
const file = (path) => new URL(path, root);
const b64 = (bytes) => Buffer.from(bytes).toString("base64");
const random = (n) => crypto.getRandomValues(new Uint8Array(n));
// Must match normalise() in src/proposal/decrypt.ts.
const normalise = (s) => s.toLowerCase().replace(/[\s-]/g, "");
const ITERATIONS = 1_000_000;
const CHROME =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const typed = readFileSync(file("private/password.txt"), "utf8").trim();
const password = normalise(typed);
if (password.length < 12) {
  console.error("Use a password of at least 12 letters and numbers: the encrypted file is public, so a short one can be guessed offline.");
  process.exit(1);
}

const { default: proposal } = await import(file("private/proposal.mjs"));

// Each PDF has its own random key, which travels inside the encrypted text.
const documents = ["proposal", "agreement"].map((name) => ({ name, key: random(32), iv: random(12) }));

const tokenFile = file("private/open-token.txt");
if (!existsSync(tokenFile)) writeFileSync(tokenFile, b64(random(32)) + "\n");
const openToken = readFileSync(tokenFile, "utf8").trim();
writeFileSync(
  file("api/_open-token-hash.js"),
  `// Written by scripts/encrypt-proposal.mjs.\nexport default "${createHash("sha256").update(openToken).digest("hex")}";\n`,
);

const salt = random(16);
const iv = random(12);
const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey(
  { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
  base,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"],
);
const unlocked = {
  proposal,
  openToken,
  pdfs: Object.fromEntries(documents.map((d) => [d.name, { key: b64(d.key), iv: b64(d.iv) }])),
};
const data = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(unlocked)));
writeFileSync(
  file("src/proposal/payload.json"),
  JSON.stringify({ iterations: ITERATIONS, salt: b64(salt), iv: b64(iv), data: b64(data) }) + "\n",
);
console.log("Wrote src/proposal/payload.json");

const printed = await printPages();
for (const { name, key, iv } of documents) {
  writeFileSync(file(`private/${proposal.files[name]}`), printed[name]);
  const aes = await crypto.subtle.importKey("raw", key, "AES-GCM", false, ["encrypt"]);
  writeFileSync(
    file(`public/${name}.bin`),
    Buffer.from(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, aes, printed[name])),
  );
  console.log(`Wrote private/${proposal.files[name]} and public/${name}.bin`);
}

// Opens the real page in headless Chrome, unlocks it and prints both documents to A4.
async function printPages() {
  const server = await createServer({
    root: fileURLToPath(root),
    logLevel: "error",
    server: { port: 5298, hmr: false },
  });
  await server.listen();
  const url = new URL("/p/print", server.resolvedUrls.local[0]).href;
  const profile = mkdtempSync(join(tmpdir(), "proposal-"));
  const chrome = spawn(CHROME, [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "about:blank",
  ]);
  try {
    const port = await new Promise((resolve, reject) => {
      let log = "";
      chrome.on("error", reject);
      chrome.on("exit", () => reject(new Error(`Chrome closed early: ${log}`)));
      chrome.stderr.on("data", (d) => {
        log += d;
        const found = log.match(/ws:\/\/127\.0\.0\.1:(\d+)/);
        if (found) resolve(found[1]);
      });
    });
    const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
    await new Promise((resolve) => (ws.onopen = resolve));
    const waiting = new Map();
    let id = 0;
    ws.onmessage = (e) => {
      const message = JSON.parse(e.data);
      waiting.get(message.id)?.(message);
    };
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        waiting.set(++id, (m) => (m.error ? reject(new Error(m.error.message)) : resolve(m.result)));
        ws.send(JSON.stringify({ id, method, params }));
      });
    const run = async (expression) =>
      (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
    const until = async (expression) => {
      for (let i = 0; i < 100; i++) {
        if (await run(expression)) return;
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
      throw new Error(`Timed out waiting for ${expression}`);
    };

    await send("Page.navigate", { url });
    await until("!!document.querySelector('#password')");
    await run(`sessionStorage.setItem("proposal-password", ${JSON.stringify(typed)}); location.reload()`);
    await until("!!document.querySelector('#packages')");
    await run("document.fonts.ready.then(() => true)");
    // The layout, text size and margins come from the print styles in proposal.css.
    const print = async () => {
      const { data } = await send("Page.printToPDF", {
        printBackground: true,
        paperWidth: 8.27,
        paperHeight: 11.69,
        preferCSSPageSize: true,
      });
      return Buffer.from(data, "base64");
    };
    const proposal = await print();
    await run('location.hash = "#agreement"');
    await until("!!document.querySelector('#agreement-text')");
    return { proposal, agreement: await print() };
  } finally {
    chrome.removeAllListeners("exit");
    const closed = new Promise((resolve) => chrome.once("exit", resolve));
    chrome.kill();
    await closed;
    rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    await server.close();
  }
}

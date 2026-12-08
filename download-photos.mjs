// Copies the site's photos from Base44 into this project so the site no longer depends on Base44.
// Usage: npm run photos   (downloads into images-source/, then optimize-images.mjs makes public/img/*.webp)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const file = "src/content.js";
let src = readFileSync(file, "utf8");
const base = src.match(/const B = "([^"]+)"/)[1];
// Every photo appears in content.js as: "name", B + "filename.png"
const photos = [...src.matchAll(/"([\w-]+)", B \+ "([^"]+)"/g)].map((m) => [m[1], m[2]]);
mkdirSync("images-source", { recursive: true });
let failed = 0;
for (const [name, remote] of photos) {
  try {
    const res = await fetch(base + remote);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const ext = remote.split(".").pop();
    writeFileSync(`images-source/${name}.${ext}`, Buffer.from(await res.arrayBuffer()));
    console.log("downloaded", name);
  } catch (e) { failed++; console.log("FAILED", name, "-", e.message); }
}
if (failed) { console.log(`\n${failed} photo(s) could not be downloaded, so the site was left pointing at Base44. Try again.`); process.exit(1); }
// All photos are here: switch the site over to its own copies.
writeFileSync(file, src.replace("const USE_LOCAL_IMAGES = false;", "const USE_LOCAL_IMAGES = true;"));
console.log("\nAll photos downloaded. The site now uses its own copies (USE_LOCAL_IMAGES = true).");

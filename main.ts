// Entry program for the news-image bounty.
// Copies the bundled newspaper front page to /output/entry.png.
// Deterministic: byte-for-byte copy, no network, no randomness,
// so repeated runs write identical bytes to /output/entry.png.
import { copyFileSync, mkdirSync } from "node:fs";

const source = new URL("./entry.png", import.meta.url);
const target = "/output/entry.png";
mkdirSync("/output", { recursive: true });
copyFileSync(source, target);

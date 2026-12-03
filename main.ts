// Writes the entry image to /output/entry.png.
// Deterministic: copies the bundled image byte-for-byte, no network.
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), "/output/entry.png");

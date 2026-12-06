// Deterministic entry: copies the bundled 6 December 2026 front-page image to the output path, no network.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), "/output/entry.png");

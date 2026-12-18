/**
 * Emberfall Sigils — make.fun entry point.
 *
 * Copies the playable game (game/) and its screenshots (screenshots/) into
 * the output directory so the platform can serve / preview them.
 *
 * Environment:
 *   MAKEFUN_BOT_DIR     source root that contains game/ and screenshots/
 *                       (default: /bot, falling back to this file's folder)
 *   MAKEFUN_OUTPUT_DIR  destination directory (default: /output)
 *
 * Node 22+, standard library only. Run with:  node main.ts
 * (Node >= 22.6 strips types natively; no build step, no dependencies.)
 */
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));

function pickSourceRoot(): string {
  const fromEnv: string | undefined = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && existsSync(join(fromEnv, "game", "index.html"))) {
    return resolve(fromEnv);
  }
  if (existsSync(join("/bot", "game", "index.html"))) {
    return "/bot";
  }
  // Local development / verification: use the folder this file lives in.
  return here;
}

function copyTree(src: string, dest: string): number {
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true, force: true });
  let files = 0;
  for (const entry of readdirSync(dest, { recursive: true })) {
    if (statSync(join(dest, String(entry))).isFile()) files += 1;
  }
  return files;
}

function main(): void {
  const sourceRoot: string = pickSourceRoot();
  const outputDir: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

  const gameSrc: string = join(sourceRoot, "game");
  const shotsSrc: string = join(sourceRoot, "screenshots");
  const gameEntry: string = join(gameSrc, "index.html");

  if (!existsSync(gameEntry)) {
    console.error(`[emberfall-sigils] missing game entry: ${gameEntry}`);
    process.exit(1);
  }

  mkdirSync(outputDir, { recursive: true });

  const gameFiles: number = copyTree(gameSrc, join(outputDir, "game"));
  console.log(`[emberfall-sigils] game/ -> ${join(outputDir, "game")} (${gameFiles} file(s))`);

  if (existsSync(shotsSrc)) {
    const shotFiles: number = copyTree(shotsSrc, join(outputDir, "screenshots"));
    console.log(
      `[emberfall-sigils] screenshots/ -> ${join(outputDir, "screenshots")} (${shotFiles} file(s))`,
    );
  } else {
    console.warn(`[emberfall-sigils] no screenshots/ folder at ${shotsSrc}; skipping`);
  }

  const served: string = join(outputDir, "game", "index.html");
  if (!existsSync(served)) {
    console.error(`[emberfall-sigils] copy verification failed: ${served} not found`);
    process.exit(1);
  }
  console.log(`[emberfall-sigils] ready: open ${served} in any desktop browser (offline, no build).`);
}

main();

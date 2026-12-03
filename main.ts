// Entry program for make.fun competition news-image-20261203.
// It copies the bundled news illustration to the output location.
// The program uses only Node.js built-in modules, needs no network,
// and always writes exactly the same bytes on every run.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the folder that holds this file, i.e. the repository root.
function repositoryRoot(): string {
  const here = fileURLToPath(import.meta.url);
  return dirname(here);
}

// Decide where the image has to go.
// The grader sets MAKEFUN_OUTPUT_DIR or expects /output; both are honoured.
function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.png");
}

// Make sure the destination folder exists before copying.
function ensureFolder(folder: string): void {
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
  }
}

// Copy the bundled picture and sanity-check the result.
// A byte-size check guards against a truncated copy: the source and
// the destination must agree, otherwise the run is reported as failed.
function publishImage(): void {
  const source = join(repositoryRoot(), "news.png");
  if (!existsSync(source)) {
    throw new Error(`bundled image is missing: ${source}`);
  }
  const target = outputPath();
  ensureFolder(dirname(target));
  copyFileSync(source, target);
  const size = statSync(target).size;
  const sourceSize = statSync(source).size;
  if (size === 0 || size !== sourceSize) {
    throw new Error("output image size does not match the bundled image");
  }
  console.log(`wrote ${target} (${size} bytes)`);
}

try {
  publishImage();
} catch (error) {
  console.error("failed to publish entry image:", error);
  process.exit(1);
}

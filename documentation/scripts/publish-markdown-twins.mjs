import { copyFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const publicDir = fileURLToPath(new URL("../dist/public/", import.meta.url));
const markdownDir = path.join(publicDir, "assets/md");

async function publish(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const source = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await publish(source);
      continue;
    }
    if (!entry.name.endsWith(".md")) continue;
    const destination = path.join(publicDir, path.relative(markdownDir, source));
    await mkdir(path.dirname(destination), { recursive: true });
    await copyFile(source, destination);
  }
}

await publish(markdownDir);

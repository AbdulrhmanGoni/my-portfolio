#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const configPath = join(root, "scripts/files-trees.json");
const outputDir = join(root, "src/components/files/trees");

const config = JSON.parse(await readFile(configPath, "utf8"));
const latest = process.argv.includes("--latest");

const kindByExtension = new Map(
  Object.entries({
    ".astro": "script",
    ".bash": "script",
    ".cjs": "script",
    ".js": "script",
    ".jsx": "script",
    ".mjs": "script",
    ".sh": "script",
    ".svelte": "script",
    ".ts": "script",
    ".tsx": "script",
    ".md": "text",
    ".mdx": "text",
    ".txt": "text",
    ".css": "file",
    ".html": "file",
    ".json": "file",
    ".jsonc": "file",
    ".sql": "file",
    ".toml": "file",
    ".xml": "file",
    ".yaml": "file",
    ".yml": "file",
    ".gif": "image",
    ".icns": "image",
    ".ico": "image",
    ".jpeg": "image",
    ".jpg": "image",
    ".png": "image",
    ".svg": "image",
    ".webp": "image",
    ".pdf": "pdf",
    ".mp3": "music",
    ".mp4": "video",
    ".iso": "iso",
    ".docx": "docx",
    ".xlsx": "xlsx",
    ".deb": "deb",
    ".7z": "archive",
    ".bz2": "archive",
    ".gz": "archive",
    ".rar": "archive",
    ".tar": "archive",
    ".tgz": "archive",
    ".xz": "archive",
    ".zip": "archive",
  }),
);

const validKinds = new Set([
  "folder",
  "file",
  "text",
  "image",
  "script",
  "archive",
  "pdf",
  "music",
  "video",
  "iso",
  "docx",
  "xlsx",
  "deb",
]);

const headers = {
  "User-Agent": "my-portfolio-files-trees",
  Accept: "application/vnd.github+json",
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchJson(url) {
  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(30_000),
  });

  if (!response.ok) {
    throw new Error(
      `${url} responded with ${response.status} ${response.statusText}.`,
    );
  }

  return response.json();
}

function resolveLatestRef(repo) {
  const output = execFileSync(
    "git",
    ["ls-remote", `https://github.com/${repo}.git`, "refs/heads/main"],
    { encoding: "utf8" },
  );
  const ref = output.trim().split(/\s+/)[0];

  if (!ref) throw new Error(`Could not resolve refs/heads/main for ${repo}.`);

  return ref;
}

function kindForName(name) {
  if (name.startsWith(".") || !name.includes(".")) return "text";
  const extension = name.slice(name.lastIndexOf(".")).toLowerCase();
  return kindByExtension.get(extension) ?? "file";
}

const compareNames = (left, right) => left.localeCompare(right, "en");

function createDirectory() {
  return { folders: new Map(), files: [] };
}

function ensureDirectory(rootDirectory, segments) {
  let directory = rootDirectory;

  for (const segment of segments) {
    let child = directory.folders.get(segment);
    if (!child) {
      child = createDirectory();
      directory.folders.set(segment, child);
    }
    directory = child;
  }

  return directory;
}

function serializeDirectory(directory) {
  const folders = [...directory.folders.entries()]
    .sort(([left], [right]) => compareNames(left, right))
    .map(([name, child]) => [name, serializeDirectory(child)]);

  const files = [...directory.files]
    .sort((left, right) => compareNames(left.name, right.name))
    .map(({ name, kind, bytes }) => [name, kind, bytes]);

  return [...folders, ...files];
}

async function fetchTree(tree) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(tree.repo)) {
    throw new Error(`Invalid repository name: ${tree.repo}`);
  }
  if (!/^[\w.@-]+$/.test(tree.name)) {
    throw new Error(`Invalid tree name: ${tree.name}`);
  }

  const ref = tree.ref;
  const treeUrl = `https://api.github.com/repos/${tree.repo}/git/trees/${encodeURIComponent(ref)}?recursive=1`;
  const treeResponse = await fetchJson(treeUrl);

  if (treeResponse.truncated) {
    throw new Error(`GitHub returned a truncated tree for ${tree.repo}@${ref}.`);
  }
  if (!Array.isArray(treeResponse.tree)) {
    throw new Error(`GitHub returned an invalid tree for ${tree.repo}@${ref}.`);
  }

  let modified = tree.modified;
  if (!modified) {
    const commit = await fetchJson(
      `https://api.github.com/repos/${tree.repo}/commits/${encodeURIComponent(ref)}`,
    );
    const date =
      commit.commit?.committer?.date ?? commit.commit?.author?.date ?? "";
    modified = date.slice(0, 10);
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(modified ?? "")) {
    throw new Error(`Could not determine modified date for ${tree.repo}@${ref}.`);
  }

  const rootDirectory = createDirectory();

  for (const item of treeResponse.tree) {
    if (!item || typeof item.path !== "string") {
      throw new Error(`GitHub returned an invalid tree entry for ${tree.repo}.`);
    }

    const segments = item.path.split("/").filter(Boolean);
    if (segments.length === 0) continue;
    const name = segments[segments.length - 1];

    if (item.type === "tree") {
      ensureDirectory(rootDirectory, segments);
      continue;
    }

    if (item.type !== "blob") {
      throw new Error(
        `Unsupported tree entry type "${item.type}" at ${item.path} in ${tree.repo}.`,
      );
    }

    const kind = kindForName(name);
    if (!validKinds.has(kind)) {
      throw new Error(`Unsupported file kind "${kind}" for ${item.path}.`);
    }

    const directory = ensureDirectory(rootDirectory, segments.slice(0, -1));
    directory.files.push({
      name,
      kind,
      bytes: typeof item.size === "number" ? item.size : 0,
    });
  }

  const entries = serializeDirectory(rootDirectory);
  if (entries.length === 0) {
    throw new Error(`No entries found for ${tree.repo}@${ref}.`);
  }

  return {
    name: tree.name,
    modified,
    itemCount: entries.length,
    data: { name: tree.name, modified, entries },
  };
}

const results = [];
let configChanged = false;

for (const tree of config.trees) {
  if (latest) {
    const ref = resolveLatestRef(tree.repo);
    if (ref !== tree.ref) {
      tree.ref = ref;
      configChanged = true;
    }
  }

  if (!tree.ref) throw new Error(`No ref configured for ${tree.name}.`);

  console.log(
    `[files-trees] Fetching ${tree.repo}@${tree.ref.slice(0, 7)}...`,
  );
  const result = await fetchTree(tree);
  results.push(result);
  console.log(
    `[files-trees] ${result.name}: ${result.itemCount} root entries, modified ${result.modified}`,
  );
}

const manifest = {
  trees: results.map(({ name, modified, itemCount }) => ({
    name,
    modified,
    itemCount,
  })),
};

await mkdir(outputDir, { recursive: true });

for (const result of results) {
  const outputPath = join(outputDir, `${result.name}.json`);
  const tempPath = `${outputPath}.tmp`;
  await writeFile(tempPath, `${JSON.stringify(result.data)}\n`);
  await rename(tempPath, outputPath);
}

const manifestPath = join(outputDir, "manifest.json");
const manifestTempPath = `${manifestPath}.tmp`;
await writeFile(manifestTempPath, `${JSON.stringify(manifest, null, 2)}\n`);
await rename(manifestTempPath, manifestPath);

if (configChanged) {
  const configTempPath = `${configPath}.tmp`;
  await writeFile(configTempPath, `${JSON.stringify(config, null, 2)}\n`);
  await rename(configTempPath, configPath);
  console.log(`[files-trees] Updated ${configPath}`);
}

console.log(
  `[files-trees] Wrote ${results.length} trees to ${outputDir}`,
);

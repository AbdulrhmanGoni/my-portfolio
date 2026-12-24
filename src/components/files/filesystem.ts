// Static, display-only filesystem for the Files demo.
//
// Locations are keyed by the path shown in the location bar, so navigation,
// history and breadcrumbs all use the same identifiers. Virtual locations
// (Recent, Starred, Network, Trash) use plain ids instead of paths.

import {
  DESKTOP,
  HOME,
  file,
  folder,
  folderSummary,
  modifiedOn,
  trashedEntry,
  type FileEntry,
  type FileKind,
} from "./entries";
import type { IconName } from "./icons";
import manifest from "./trees/manifest.json";
import { isTreeId, loadTree, type TreeId } from "./trees";

export { DESKTOP, HOME, type FileEntry, type FileKind };

export type EmptyState = {
  icon: IconName;
  title: string;
  subtitle?: string;
};

export type Location = {
  label: string;
  icon: IconName;
  columns: "standard" | "trash" | "none";
  entries: FileEntry[];
  empty?: EmptyState;
  networkBar?: boolean;
  trashBar?: boolean;
};

type TreeMeta = {
  id: TreeId;
  name: string;
  modified: string;
  itemCount: number;
};

const treeMetas: TreeMeta[] = (
  manifest.trees as Array<Omit<TreeMeta, "id">>
).map((tree) => {
  if (!isTreeId(tree.name)) {
    throw new Error(`Unknown folder tree: ${tree.name}`);
  }
  return {
    id: tree.name,
    name: tree.name,
    modified: tree.modified,
    itemCount: tree.itemCount,
  };
});

const lazyEntries = new Map<TreeId, FileEntry>(
  treeMetas.map((tree) => [
    tree.id,
    folderSummary(tree.name, modifiedOn(tree.modified), tree.itemCount, DESKTOP),
  ]),
);

const lazyEntry = (id: TreeId): FileEntry => {
  const entry = lazyEntries.get(id);
  if (!entry) throw new Error(`Missing folder tree: ${id}`);
  return entry;
};

const lazyRoots = new Set(treeMetas.map((tree) => `${DESKTOP}/${tree.name}`));

// Single source of truth for the files on the desktop: the desktop icon grid
// (DesktopFilesIcons.astro) and this Files app's Desktop folder both render
// this list, in this order.
export const desktopEntries: FileEntry[] = [
  file("my-secrets.txt", "text", "1.1 kB", modifiedOn("2026-12-22")),
  lazyEntry("denokv-gui-client"),
  lazyEntry("mecha_agent"),
  folder("OpenCode", modifiedOn("2026-12-16"), [], DESKTOP),
  lazyEntry("my-portfolio"),
  folder("electron-builder", modifiedOn("2025-12-23"), [], DESKTOP),
  file("resume.pdf", "pdf", "184 kB", modifiedOn("2026-12-09")),
  file("setup.sh", "script", "3.4 kB", modifiedOn("2026-12-21")),
  folder("wallpapers", modifiedOn("2026-11-23"), [], DESKTOP),
  lazyEntry("bilal@king.it"),
  file("runtime-raw-tcp-test.code-workspace", "file", "2.3 kB", modifiedOn("2026-09-24")),
  file("denokv-gui-client-1.32.1-linux-amd64.deb", "deb", "98.4 MB", modifiedOn("2026-011-03")),
  folder("zig-playground", modifiedOn("2025-12-23"), [], DESKTOP),
  folder("rust-playground", modifiedOn("2026-08-25"), [], DESKTOP),
  folder("go-playground", modifiedOn("2026-11-23"), [], DESKTOP),
  folder("AM-store", modifiedOn("2026-07-26"), [], DESKTOP),
  file("Dr. Stone Reboot: Byakuya.pdf", "pdf", "29.3 MB", modifiedOn("2026-01-03")),
  file("2025 El Clásico highlights.mp4", "video", "250.7 MB", modifiedOn("2026-9-18")),
];

const homeEntries: FileEntry[] = [
  folder("Android", modifiedOn("2026-11-23"), []),
  folder("chess-board-bench", modifiedOn("2026-09-24"), []),
  folder("cloudflair-stuff", modifiedOn("2026-10-24"), []),
  folder("commit-and-tag-version", modifiedOn("2026-11-25"), []),
  folder("Desktop", modifiedOn("2026-12-21"), desktopEntries),
  folder("Documents", modifiedOn("2026-12-09"), [
    file("manar-platform-questions.docx", "docx", "100 kB", modifiedOn("2026-11-23")),
    file("manar-project-presentation.pdf", "pdf", "387.8 kB", modifiedOn("2026-11-23")),
    file("contractors.xlsx", "xlsx", "32.7 kB", modifiedOn("2026-12-02")),
  ]),
  folder("Downloads", modifiedOn("2026-12-21"), [
    file("cachyos-desktop-linux-260628.iso", "iso", "3.2 GB", modifiedOn("2026-12-19")),
    file("ventoy-1.1.17-linux.tar.gz", "archive", "20 MB", modifiedOn("2026-10-24")),
    file("detective-conan-wallpaper.jpg", "image", "2.7 MB", modifiedOn("2026-12-16")),
    file("Dr.Stone-manga-wallpaper.png", "image", "1.3 MB", modifiedOn("2026-12-16")),
    file("one-piece-wallpaper.jpg", "image", "2.5 MB", modifiedOn("2026-12-16")),
    file("Inuyasha-wallpaper.webp", "image", "1.4 MB", modifiedOn("2026-12-16")),
  ]),
  folder("ghostling", modifiedOn("2026-08-25"), []),
  folder("latest-barca-match", modifiedOn("2026-05-27"), []),
  folder("LLMs_TDM", modifiedOn("2024-12-23"), []),
  folder("manar", modifiedOn("2026-12-02"), []),
  folder("Music", modifiedOn("2026-07-26"), [
    file("Kimi Ga Ireba - Detective Conan - Full OP Theme Song.mp3", "music", "5.1 MB", modifiedOn("2026-07-26")),
  ]),
  folder("Pictures", modifiedOn("2026-12-02"), [
    folder("Screenshots", modifiedOn("2026-10-08"), [
      file("Screenshot From 2026-10-08 11-10-12.png", "image", "51 kB", modifiedOn("2026-10-08")),
    ]),
    file("profile.png", "image", "820 kB", modifiedOn("2026-12-02")),
    file("wallpaper-forest.jpg", "image", "1.4 MB", modifiedOn("2026-12-02")),
  ]),
  folder("problems-solving", modifiedOn("2025-12-23"), []),
  folder("Templates", modifiedOn("2024-12-23"), []),
  folder("Videos", modifiedOn("2025-8-13"), [
    file("From TCP to HTTP | Full Course by @ThePrimeagen.mp4", "video", "2.3 GB", modifiedOn("2025-8-13")),
    file("Attack on Titan Season 3, Episode 17.mp4", "video", "412 MB", modifiedOn("2022-1-13")),
    file("Neymar Skills 2014-2017.mp4", "video", "318 MB", modifiedOn("2018-4-30")),
    file("Naruto Shippuden, Episode 420.mp4", "video", "258 MB", modifiedOn("2019-5-27")),
    file("Assassination Classroom, S2 - E24, Graduation Time.mp4", "video", "289 MB", modifiedOn("2023-1-13")),
  ]),
  folder(".cache", modifiedOn("2025-12-24"), []),
  folder(".config", modifiedOn("2026-1-10"), []),
  folder(".cargo", modifiedOn("2026-1-26"), []),
  folder(".docker", modifiedOn("2026-2-12"), []),
  folder(".denokv-gui-client", modifiedOn("2026-2-28"), []),
  folder(".gnome", modifiedOn("2026-3-17"), []),
  folder(".bun", modifiedOn("2026-4-2"), []),
  folder(".deno", modifiedOn("2026-4-19"), []),
  folder(".npm", modifiedOn("2026-5-5"), []),
  folder(".nvm", modifiedOn("2026-5-22"), []),
  folder(".local", modifiedOn("2026-6-7"), []),
  folder(".ssh", modifiedOn("2026-6-24"), []),
  folder(".opencode", modifiedOn("2026-7-11"), []),
  folder(".password-store", modifiedOn("2026-7-27"), []),
  folder(".vscode", modifiedOn("2026-8-13"), []),
  folder(".wrangler", modifiedOn("2026-8-29"), []),
  folder(".zig", modifiedOn("2026-9-15"), []),
  file(".bash_history", "file", "41.8 kB", modifiedOn("2026-10-1")),
  file(".bashrc", "file", "7.7 kB", modifiedOn("2026-10-18")),
  file(".bash_logout", "file", "220 bytes", modifiedOn("2026-11-3")),
  file(".gitconfig", "file", "378 bytes", modifiedOn("2026-11-20")),
  file(".npmrc", "file", "74 bytes", modifiedOn("2026-12-6")),
  file(".profile", "file", "1.4 kB", modifiedOn("2026-12-23")),
];

const sidebarIcons: Record<string, IconName> = {
  Documents: "documents",
  Downloads: "downloads",
  Music: "music",
  Pictures: "pictures",
  Videos: "videos",
};

const folderIcon = (name: string): IconName => sidebarIcons[name] ?? "folder";

export const locations: Record<string, Location> = {
  [HOME]: {
    label: "Home",
    icon: "home",
    columns: "standard",
    entries: homeEntries,
  },
  recent: {
    label: "Recent",
    icon: "recent",
    columns: "none",
    entries: [],
    empty: { icon: "recent", title: "No Recent Files" },
  },
  starred: {
    label: "Starred",
    icon: "star",
    columns: "none",
    entries: [],
    empty: { icon: "star", title: "No Starred Files" },
  },
  network: {
    label: "Network",
    icon: "network",
    columns: "none",
    entries: [],
    empty: {
      icon: "network",
      title: "No Known Connections",
      subtitle: "Enter an address to connect to a network location.",
    },
    networkBar: true,
  },
  trash: {
    label: "Trash",
    icon: "trash",
    columns: "trash",
    entries: [
      trashedEntry(
        "windows-manager-test",
        "folder",
        "33 items",
        modifiedOn("2026-10-22T17:30"),
        "Desktop"
      ),
      trashedEntry(
        "python-cheat-sheet.pdf",
        "pdf",
        "215 kB",
        modifiedOn("2026-12-22T17:30"),
        "Downloads"
      ),
      trashedEntry(
        "opencode-desktop-electron-linux-amd64.deb",
        "deb",
        "250 MB",
        modifiedOn("2026-12-09T13:47"),
        "Downloads"
      ),
      trashedEntry(
        "docker-desktop-amd64.deb",
        "deb",
        "481 MB",
        modifiedOn("2026-12-09T13:20"),
        "Downloads"
      ),
      trashedEntry(
        "Screenshot From 2026-12-21 02-27-12.png",
        "image",
        "48 kB",
        modifiedOn("2026-12-21T02:27"),
        "Pictures/Screenshots"
      ),
      trashedEntry(
        "Screenshot From 2026-12-22 08-52-09.png",
        "image",
        "42 kB",
        modifiedOn("2026-12-22T08:52"),
        "Pictures/Screenshots"
      ),
    ],
    trashBar: true,
  },
};

const registerLocation = (entry: FileEntry, skipLazyRoots = false): void => {
  if (!entry.path) return;
  if (skipLazyRoots && lazyRoots.has(entry.path)) return;
  locations[entry.path] = {
    label: entry.name,
    icon: folderIcon(entry.name),
    columns: "standard",
    entries: entry.children ?? [],
    empty: { icon: "folder", title: "Folder is Empty" },
  };
  for (const child of entry.children ?? [])
    registerLocation(child, skipLazyRoots);
};

for (const entry of homeEntries) registerLocation(entry, true);

const treePromises = new Map<TreeId, Promise<void>>();

const findTree = (path: string): TreeMeta | undefined =>
  treeMetas.find(
    (tree) =>
      path === `${DESKTOP}/${tree.name}` ||
      path.startsWith(`${DESKTOP}/${tree.name}/`),
  );

const loadTreeLocations = (tree: TreeId): Promise<void> => {
  let promise = treePromises.get(tree);
  if (!promise) {
    promise = loadTree(tree)
      .then((root) => {
        registerLocation(root);
      })
      .catch((error) => {
        treePromises.delete(tree);
        throw error;
      });
    treePromises.set(tree, promise);
  }
  return promise;
};

export const isLazyLocation = (path: string): boolean =>
  Boolean(findTree(path));

export const ensureLocation = async (path: string): Promise<boolean> => {
  if (locations[path]) return true;
  const tree = findTree(path);
  if (!tree) return false;
  await loadTreeLocations(tree.id);
  return Boolean(locations[path]);
};

export const sidebarSections: Array<
  Array<{ path: string; label: string; icon: IconName }>
> = [
    [
      { path: HOME, label: "Home", icon: "home" },
      { path: "recent", label: "Recent", icon: "recent" },
      { path: "starred", label: "Starred", icon: "star" },
      { path: "network", label: "Network", icon: "network" },
      { path: "trash", label: "Trash", icon: "trash" },
    ],
    [
      { path: DESKTOP, label: "Desktop", icon: "folder" },
      { path: `${HOME}/Documents`, label: "Documents", icon: "documents" },
      { path: `${HOME}/Music`, label: "Music", icon: "music" },
      { path: `${HOME}/Pictures`, label: "Pictures", icon: "pictures" },
      { path: `${HOME}/Videos`, label: "Videos", icon: "videos" },
      { path: `${HOME}/Downloads`, label: "Downloads", icon: "downloads" },
    ],
  ];


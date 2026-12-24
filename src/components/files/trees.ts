import {
  DESKTOP,
  file,
  folder,
  formatSize,
  modifiedOn,
  type FileEntry,
  type FileKind,
} from "./entries";

type PackedEntry =
  | [name: string, children: PackedEntry[]]
  | [name: string, kind: FileKind, bytes: number];

type PackedTree = {
  name: string;
  modified: string;
  entries: PackedEntry[];
};

const treeLoaders = {
  "denokv-gui-client": () => import("./trees/denokv-gui-client.json"),
  mecha_agent: () => import("./trees/mecha_agent.json"),
  "my-portfolio": () => import("./trees/my-portfolio.json"),
  "bilal@king.it": () => import("./trees/bilal@king.it.json"),
} as const;

export type TreeId = keyof typeof treeLoaders;

export const isTreeId = (value: string): value is TreeId =>
  Object.hasOwn(treeLoaders, value);

const isFolderEntry = (
  entry: PackedEntry,
): entry is [name: string, children: PackedEntry[]] =>
  Array.isArray(entry[1]);

const hydrateEntries = (
  entries: PackedEntry[],
  modified: Date,
  parent: string,
): FileEntry[] =>
  entries.map((entry) => {
    if (isFolderEntry(entry)) {
      const [name, children] = entry;
      const path = `${parent}/${name}`;
      return folder(
        name,
        modified,
        hydrateEntries(children, modified, path),
        parent,
      );
    }
    const [name, kind, bytes] = entry;
    return file(name, kind, formatSize(bytes), modified);
  });

export const loadTree = async (id: TreeId): Promise<FileEntry> => {
  const module = await treeLoaders[id]();
  const data = module.default as unknown as PackedTree;
  const modified = modifiedOn(data.modified);
  const rootPath = `${DESKTOP}/${data.name}`;
  return folder(
    data.name,
    modified,
    hydrateEntries(data.entries, modified, rootPath),
    DESKTOP,
  );
};

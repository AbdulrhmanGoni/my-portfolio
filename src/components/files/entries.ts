import type { EntryIconName } from "./icons";

export type FileKind = EntryIconName;

export type FileEntry = {
  name: string;
  kind: FileKind;
  size: string;
  owner?: string;
  modified?: Date;
  trashed?: Date;
  detail?: string;
  path?: string;
  children?: FileEntry[];
};

export const HOME = "/home/abdulrhman";

export const DESKTOP = `${HOME}/Desktop`;

const OWNER = "abdulrhman (You)";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

export const modifiedOn = (value: string): Date => {
  const [datePart, timePart] = value.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour = 0, minute = 0] = timePart?.split(":").map(Number) ?? [];
  return new Date(year, month - 1, day, hour, minute);
};

const relativeTimeFormatter = new Intl.RelativeTimeFormat("en-US", {
  style: "long",
  numeric: "auto",
});

const startOfDay = (date: Date): number =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

export const formatModified = (
  modified?: Date,
  now: Date = new Date(),
): string => {
  if (!modified) return "";

  const days = Math.round(
    (startOfDay(now) - startOfDay(modified)) / DAY_IN_MS,
  );

  const format = (value: number, unit: Intl.RelativeTimeFormatUnit) => {
    const text = relativeTimeFormatter.format(value, unit);
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const years = Math.floor(days / 365);
  if (years > 0) return format(-years, "year");

  const months = Math.floor(days / 30);
  if (months > 0) return format(-months, "month");

  const weeks = Math.floor(days / 7);
  if (weeks > 0) return format(-weeks, "week");

  return format(-days, "day");
};

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

export const formatTrashed = (
  trashed?: Date,
  now: Date = new Date(),
): string =>
  trashed
    ? `${formatModified(trashed, now)}, ${timeFormatter.format(trashed)}`
    : "";

const sizeUnits = ["kB", "MB", "GB", "TB"];

export const formatSize = (bytes: number): string => {
  if (bytes < 1000) return `${bytes} B`;
  let value = bytes / 1000;
  let unit = 0;
  while (value >= 1000 && unit < sizeUnits.length - 1) {
    value /= 1000;
    unit += 1;
  }
  const formatted = value < 10 ? value.toFixed(1) : String(Math.round(value));
  return `${formatted} ${sizeUnits[unit]}`;
};

export const folder = (
  name: string,
  modified: Date,
  children: FileEntry[],
  parent: string = HOME,
): FileEntry => ({
  name,
  kind: "folder",
  size: `${children.length} items`,
  owner: OWNER,
  modified,
  path: `${parent}/${name}`,
  children,
});

export const folderSummary = (
  name: string,
  modified: Date,
  itemCount: number,
  parent: string = HOME,
): FileEntry => ({
  name,
  kind: "folder",
  size: `${itemCount} items`,
  owner: OWNER,
  modified,
  path: `${parent}/${name}`,
});

export const file = (
  name: string,
  kind: FileKind,
  size: string,
  modified: Date,
): FileEntry => ({ name, kind, size, owner: OWNER, modified });

export const trashedEntry = (
  name: string,
  kind: FileKind,
  size: string,
  trashed: Date,
  parent: string,
): FileEntry => ({ name, kind, size, owner: OWNER, trashed, detail: `${parent}/${name}`, });

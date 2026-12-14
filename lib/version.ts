import { execSync } from "child_process";

export interface VersionEntry {
  version: number;
  hash: string;
  date: string;
  message: string;
}

/** Read git log and return version history (newest first). */
export function getVersionHistory(limit = 20): VersionEntry[] {
  try {
    const log = execSync(
      `git log --pretty=format:"%h|%aI|%s" -n ${limit} -- content/`,
      { encoding: "utf-8", timeout: 5000 }
    ).trim();

    if (!log) return [];

    const entries = log.split("\n").map((line, i, arr) => {
      const [hash, date, ...msgParts] = line.split("|");
      return {
        version: arr.length - i,
        hash: hash.replace(/"/g, ""),
        date: formatDate(date.replace(/"/g, "")),
        message: msgParts.join("|").replace(/"/g, ""),
      };
    });

    return entries;
  } catch {
    return [];
  }
}

/** Get the latest version number and date. */
export function getLatestVersion(): { version: number; date: string } | null {
  const history = getVersionHistory(1);
  if (!history.length) return null;
  return { version: history[0].version, date: history[0].date };
}

function formatDate(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return isoDate;
  }
}

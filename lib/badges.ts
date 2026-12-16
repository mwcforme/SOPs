import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content");
const BADGE_WINDOW_MS = 48 * 60 * 60 * 1000; // 48 hours

export type Badge = "new" | "updated" | null;

interface FileHistory {
  lastCommitMs: number;
  commitCount: number;
}

/** Get the last commit time and total commit count for a content file. */
function getFileHistory(slug: string): FileHistory | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  try {
    // Last commit timestamp
    const lastLog = execSync(
      `git log -1 --pretty=format:"%aI" -- "${filePath}"`,
      { encoding: "utf-8", timeout: 5000 },
    ).trim().replace(/"/g, "");
    if (!lastLog) return null;
    const lastCommitMs = new Date(lastLog).getTime();

    // Total commit count for this file
    const countLog = execSync(
      `git rev-list --count HEAD -- "${filePath}"`,
      { encoding: "utf-8", timeout: 5000 },
    ).trim();
    const commitCount = parseInt(countLog, 10) || 0;

    return { lastCommitMs, commitCount };
  } catch {
    return null;
  }
}

/**
 * Determine the badge for an SOP.
 * - "new" if the file was created (1 commit) within the last 48 hours
 * - "updated" if the file was modified (2+ commits) within the last 48 hours
 * - null otherwise
 */
export function getBadge(slug: string): Badge {
  const history = getFileHistory(slug);
  if (!history) return null;

  const age = Date.now() - history.lastCommitMs;
  if (age > BADGE_WINDOW_MS) return null;

  return history.commitCount <= 1 ? "new" : "updated";
}

/** Get badges for all SOPs at once. */
export function getAllBadges(slugs: string[]): Record<string, Badge> {
  const result: Record<string, Badge> = {};
  for (const slug of slugs) {
    result[slug] = getBadge(slug);
  }
  return result;
}

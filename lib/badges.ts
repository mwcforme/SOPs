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

/**
 * Get the set of section IDs that were added or changed in the last 48 hours.
 * Uses git diff to find which ## headings were touched in recent commits.
 */
export function getChangedSections(slug: string): Set<string> {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return new Set();

  const history = getFileHistory(slug);
  if (!history || Date.now() - history.lastCommitMs > BADGE_WINDOW_MS) return new Set();

  try {
    // Get the diff of changes in the last 48 hours
    const since = new Date(Date.now() - BADGE_WINDOW_MS).toISOString();
    const diff = execSync(
      `git log --since="${since}" -p --unified=0 -- "${filePath}"`,
      { encoding: "utf-8", timeout: 5000 },
    );

    const changed = new Set<string>();

    // Find all ## headings in added lines (lines starting with +## )
    for (const line of diff.split("\n")) {
      if (line.startsWith("+") && !line.startsWith("+++")) {
        const content = line.slice(1);
        const heading = content.match(/^## (.+)/);
        if (heading) {
          const id = heading[1].trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          changed.add(id);
        }
      }
    }

    // If a new file (1 commit), mark all sections
    if (history.commitCount <= 1) {
      const raw = fs.readFileSync(filePath, "utf-8");
      for (const line of raw.split("\n")) {
        const heading = line.match(/^## (.+)/);
        if (heading) {
          const id = heading[1].trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
          changed.add(id);
        }
      }
    }

    // Also find section headings that appear near changed lines
    // (content changed under a heading, even if the heading itself wasn't)
    const raw = fs.readFileSync(filePath, "utf-8");
    const lines = raw.split("\n");
    const diffLines = diff.split("\n");

    for (const diffLine of diffLines) {
      // Git unified diff has @@ -a,b +c,d @@ which tells us line numbers
      const hunkMatch = diffLine.match(/^@@ .+\+(\d+)/);
      if (hunkMatch) {
        const lineNum = parseInt(hunkMatch[1], 10) - 1;
        // Walk backwards from the changed line to find its parent ## heading
        for (let i = Math.min(lineNum, lines.length - 1); i >= 0; i--) {
          const heading = lines[i].match(/^## (.+)/);
          if (heading) {
            const id = heading[1].trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            changed.add(id);
            break;
          }
        }
      }
    }

    return changed;
  } catch {
    return new Set();
  }
}

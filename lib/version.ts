import { execSync } from "child_process";

export interface VersionEntry {
  version: number;
  hash: string;
  date: string;
  author: string;
  message: string;
}

/** Read git log and return version history (newest first). */
export function getVersionHistory(limit = 20): VersionEntry[] {
  try {
    const log = execSync(
      `git log --pretty=format:"%h|%aI|%aN|%s" -n ${limit} -- content/`,
      { encoding: "utf-8", timeout: 5000 }
    ).trim();

    if (!log) return [];

    const all = log.split("\n").map((line) => {
      const [hash, date, author, ...msgParts] = line.split("|");
      return {
        hash: hash.replace(/"/g, ""),
        date: formatDate(date.replace(/"/g, "")),
        author: shortName(author.replace(/"/g, "")),
        message: msgParts.join("|").replace(/"/g, ""),
      };
    });

    // Only show actual SOP content changes, not design/code/infra commits.
    const DESIGN_PATTERNS = [
      /^fix (mobile|hamburger|header|nav|layout|overflow|viewport|css|brand|emoji|grid|tab|toc|sticky)/i,
      /^(clean up|flatten|remove|apply) .*(design|css|layout|color|logo|brand|grid|icon|responsive|menu|font)/i,
      /^(mobile responsive|add readme|add mkdocs|next\.js site)/i,
      /^fix git|^fix author|^update.*url/i,
    ];

    const entries = all
      .filter((e) => !DESIGN_PATTERNS.some((p) => p.test(e.message)))
      .map((e, i, arr) => ({
        ...e,
        version: arr.length - i,
      }));

    return entries;
  } catch {
    return [];
  }
}

/** Get the latest version number and date. */
export function getLatestVersion(): { version: number; date: string; author: string } | null {
  const history = getVersionHistory(1);
  if (!history.length) return null;
  return { version: history[0].version, date: history[0].date, author: history[0].author };
}

/** Map git author names to display names. */
function shortName(name: string): string {
  const map: Record<string, string> = {
    "devaayubzai": "A.Ayubzai",
    "adib ayubzai": "A.Ayubzai",
    "sridez-app": "A.Ayubzai",
    "eric obrien": "E.O'Brien",
    "erobrien": "E.O'Brien",
    "eric o'brien": "E.O'Brien",
    "hammad ullah": "H.Ullah",
    "hammad": "H.Ullah",
  };
  const key = name.toLowerCase().trim();
  return map[key] || name;
}

function formatDate(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    return d.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "America/New_York",
    });
  } catch {
    return isoDate;
  }
}

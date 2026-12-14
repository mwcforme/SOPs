import fs from "fs";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface SOPMeta {
  slug: string;
  title: string;
  subtitle: string;
  audience: string;
  lastUpdated: string;
  category: string;
}

export interface SOP extends SOPMeta {
  content: string;
  sections: Section[];
}

export interface Section {
  id: string;
  title: string;
  content: string;
  type: "overview" | "how-to" | "reference" | "edge-cases" | "glossary" | "dos-and-donts";
}

/** Parse frontmatter from --- delimited block at top of markdown. */
function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const meta: Record<string, string> = {};
  if (!raw.startsWith("---")) return { meta, body: raw };
  const end = raw.indexOf("---", 3);
  if (end === -1) return { meta, body: raw };
  const frontmatter = raw.slice(3, end).trim();
  for (const line of frontmatter.split("\n")) {
    const idx = line.indexOf(":");
    if (idx > 0) {
      meta[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
  }
  return { meta, body: raw.slice(end + 3).trim() };
}

/** Split markdown into sections by ## headings. */
function splitSections(body: string): Section[] {
  const sections: Section[] = [];
  const parts = body.split(/^## /m);

  for (let p = 0; p < parts.length; p++) {
    const part = parts[p];
    if (!part.trim()) continue;
    const lines = part.split("\n");
    const titleLine = lines[0].trim();
    const content = lines.slice(1).join("\n").trim();

    if (!titleLine) continue;

    // Skip the intro text before the first ## heading (it has no ## prefix)
    if (p === 0 && !body.startsWith("## ")) continue;

    const id = titleLine.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const type = detectSectionType(titleLine);

    sections.push({ id, title: titleLine, content, type });
  }

  return sections;
}

function detectSectionType(title: string): Section["type"] {
  const t = title.toLowerCase();
  if (t.includes("glossary") || t.includes("definitions")) return "glossary";
  if (t.includes("do") && t.includes("don't")) return "dos-and-donts";
  if (t.includes("edge") || t.includes("exception") || t.includes("special")) return "edge-cases";
  if (t.includes("how to") || t.includes("record") || t.includes("step")) return "how-to";
  if (t.includes("stage") || t.includes("field") || t.includes("section") || t.includes("task")) return "reference";
  return "overview";
}

export function getAllSOPs(): SOPMeta[] {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { meta, body } = parseFrontmatter(raw);
    const firstLine = body.split("\n").find((l) => l.trim().length > 0) ?? "";
    const title = meta.title || firstLine.replace(/^#+\s*/, "").trim() || slug;
    return {
      slug,
      title,
      subtitle: meta.subtitle || "",
      audience: meta.audience || "All staff",
      lastUpdated: meta.lastUpdated || "Dec 14, 2026",
      category: meta.category || "General",
    };
  });
}

export function getSOPBySlug(slug: string): SOP | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { meta, body } = parseFrontmatter(raw);
  const firstLine = body.split("\n").find((l) => l.trim().length > 0) ?? "";
  const title = meta.title || firstLine.replace(/^#+\s*/, "").trim() || slug;
  const sections = splitSections(body);
  return {
    slug,
    title,
    subtitle: meta.subtitle || "",
    audience: meta.audience || "All staff",
    lastUpdated: meta.lastUpdated || "Dec 14, 2026",
    category: meta.category || "General",
    content: body,
    sections,
  };
}

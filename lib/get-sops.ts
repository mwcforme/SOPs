import fs from "fs";
import path from "path";

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface SOP {
  slug: string;
  title: string;
  content: string;
}

export function getAllSOPs(): SOP[] {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  return files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const firstLine = raw.split("\n").find((l) => l.trim().length > 0) ?? "";
    const title = firstLine.replace(/^#+\s*/, "").trim() || slug;
    return { slug, title, content: raw };
  });
}

export function getSOPBySlug(slug: string): SOP | null {
  const filePath = path.join(CONTENT_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const firstLine = raw.split("\n").find((l) => l.trim().length > 0) ?? "";
  const title = firstLine.replace(/^#+\s*/, "").trim() || slug;
  return { slug, title, content: raw };
}

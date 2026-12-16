/** Markdown-to-HTML: tables, headings, lists, bold, code, links, paragraphs. */
export function renderMarkdown(md: string): string {
  const lines = md.split("\n");
  const html: string[] = [];
  let inTable = false;
  let inList = false;
  let listType: "ul" | "ol" = "ul";
  let headerRow = true;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Skip the top-level H1 (rendered separately)
    if (trimmed.match(/^#\s+/) && !trimmed.match(/^##/)) continue;

    // Table rows
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
      if (cells.every((c) => /^[-:]+$/.test(c))) { headerRow = false; continue; }
      if (!inTable) { html.push('<table>'); inTable = true; headerRow = true; }
      const tag = headerRow ? "th" : "td";
      html.push(`<tr>${cells.map((c) => `<${tag}>${inline(c)}</${tag}>`).join("")}</tr>`);
      continue;
    }
    if (inTable) { html.push("</table>"); inTable = false; headerRow = true; }

    // Headings
    const hMatch = trimmed.match(/^(#{2,6})\s+(.+)/);
    if (hMatch) {
      if (inList) { html.push(listType === "ul" ? "</ul>" : "</ol>"); inList = false; }
      const level = hMatch[1].length;
      const id = hMatch[2].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      html.push(`<h${level} id="${id}">${inline(hMatch[2])}</h${level}>`);
      continue;
    }

    // Unordered list
    if (/^[•\-*]\s/.test(trimmed)) {
      if (!inList || listType !== "ul") {
        if (inList) html.push("</ol>");
        html.push("<ul>"); inList = true; listType = "ul";
      }
      html.push(`<li>${inline(trimmed.replace(/^[•\-*]\s+/, ""))}</li>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s/.test(trimmed)) {
      if (!inList || listType !== "ol") {
        if (inList) html.push("</ul>");
        html.push("<ol>"); inList = true; listType = "ol";
      }
      html.push(`<li>${inline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`);
      continue;
    }

    if (inList) { html.push(listType === "ul" ? "</ul>" : "</ol>"); inList = false; }

    if (!trimmed) continue;

    html.push(`<p>${inline(trimmed)}</p>`);
  }

  if (inTable) html.push("</table>");
  if (inList) html.push(listType === "ul" ? "</ul>" : "</ol>");

  return html.join("\n");
}

function inline(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" style="max-width:100%;border-radius:8px;border:1px solid #E2E4E9;margin:12px 0" />')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

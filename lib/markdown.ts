/** Simple markdown-to-HTML for tables, headings, lists, bold, code, paragraphs. */
export function renderMarkdown(md: string): string {
  const lines = md.split("\n");
  const html: string[] = [];
  let inTable = false;
  let inList = false;
  let listType: "ul" | "ol" = "ul";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Table rows
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
      // Skip separator row
      if (cells.every((c) => /^[-:]+$/.test(c))) continue;
      if (!inTable) { html.push('<table class="sop-table">'); inTable = true; }
      const tag = !html.some((h) => h.includes("<tr>")) ? "th" : "td";
      html.push(`<tr>${cells.map((c) => `<${tag}>${inline(c)}</${tag}>`).join("")}</tr>`);
      continue;
    }
    if (inTable) { html.push("</table>"); inTable = false; }

    // Headings
    const hMatch = trimmed.match(/^(#{1,6})\s+(.+)/);
    if (hMatch) {
      if (inList) { html.push(listType === "ul" ? "</ul>" : "</ol>"); inList = false; }
      const level = hMatch[1].length;
      html.push(`<h${level}>${inline(hMatch[2])}</h${level}>`);
      continue;
    }

    // Unordered list
    if (/^[•\-\*]\s/.test(trimmed)) {
      if (!inList || listType !== "ul") {
        if (inList) html.push("</ol>");
        html.push("<ul>"); inList = true; listType = "ul";
      }
      html.push(`<li>${inline(trimmed.replace(/^[•\-\*]\s+/, ""))}</li>`);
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

    // Empty line
    if (!trimmed) continue;

    // Paragraph
    html.push(`<p>${inline(trimmed)}</p>`);
  }

  if (inTable) html.push("</table>");
  if (inList) html.push(listType === "ul" ? "</ul>" : "</ol>");

  return html.join("\n");
}

function inline(text: string): string {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

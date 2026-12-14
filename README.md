# Men's Wellness Centers — Standard Operating Procedures

**Live site:** [sops-mwc-2026-2027.vercel.app](https://sops-mwc-2026-2027.vercel.app)
**Repo:** [github.com/mwcforme/SOPs](https://github.com/mwcforme/SOPs)

---

## How This Works

This is a **Next.js site** that turns markdown files into a branded SOP website. Push to `main` → Vercel builds and deploys to production. Push a branch → Vercel creates a preview URL for review before publishing.

### Adding or editing an SOP

1. All SOPs live in the `content/` folder as `.md` files.
2. Edit the markdown file directly, or create a new one.
3. Commit and push to `main` — the site rebuilds automatically.
4. The live site updates within ~30 seconds.

### Creating a new SOP

Create a new `.md` file in `content/`. Every SOP needs **frontmatter** at the top:

```markdown
---
title: Your SOP Title
subtitle: A short description
audience: Who this is for (e.g., PCCs, All staff)
category: Category name (e.g., Contact Center, Pipeline, General)
lastUpdated: Dec 14, 2026
---

# Your SOP Title

Your content here. Use ## for sections.

## Section One

Content...

## Section Two

Content...
```

**Rules:**
- The `title` shows in the nav, homepage cards, and page header.
- The `category` groups SOPs on the homepage and in the nav dropdown. Use an existing category or create a new one.
- The `audience` shows as a badge on the card.
- Use `## Heading` for sections — these become the sidebar table of contents and tabs.
- Section headings are auto-classified into tabs based on keywords:
  - Contains "how to" or "record" or "step" → **How To** tab
  - Contains "stage" or "field" or "section" or "task" → **Reference** tab
  - Contains "edge" or "exception" or "special" → **Edge Cases** tab
  - Contains "do" and "don't" → **Do's & Don'ts** tab
  - Contains "glossary" or "definitions" → **Glossary** tab
  - Everything else → **Overview** tab

### Markdown features supported

- `**bold**` → **bold**
- `*italic*` → *italic*
- `` `code` `` → `code`
- `[link text](https://url)` → clickable link (opens in new tab)
- `- bullet` → bullet list
- `1. numbered` → numbered list
- `| col1 | col2 |` → tables with navy headers
- `### Subheading` → subheading within a section

### Updating the lastUpdated date

Change the `lastUpdated` field in the frontmatter manually. This is intentional — it only updates when you say the content changed, not on every commit.

## Project Structure

```
SOPs/
├── app/                    — Next.js app (layout, pages, components)
│   ├── layout.tsx          — Header, nav, mobile menu
│   ├── page.tsx            — Homepage with SOP cards grid
│   ├── mobile-menu.tsx     — Hamburger menu for phone/tablet
│   ├── globals.css         — Brand colors and article styling
│   └── [slug]/
│       ├── page.tsx        — SOP detail page
│       └── sop-tabs.tsx    — Tabbed sections + TOC sidebar
├── content/                — All SOP markdown files (this is what you edit)
│   ├── contact-center-guide.md
│   ├── opportunity-card-guide.md
│   ├── pcc-workflow-guide.md
│   ├── ghl-resources.md
│   └── dos-and-donts.md
├── lib/
│   ├── get-sops.ts         — Reads markdown files, parses frontmatter, splits sections
│   └── markdown.ts         — Converts markdown to HTML (tables, lists, links, bold, code)
├── public/logos/            — MWC wordmark logo
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Brand Colors

| Color | Hex | Usage |
|---|---|---|
| Navy | `#0B1029` | Header, table headers, active tabs, dark backgrounds |
| Orange (MC) | `#C94F00` | Links, hover states, card accents |
| Orange hover | `#A84200` | Link hover |
| White | `#FFFFFF` | Text on navy/orange |
| Text ink | `#0B0F19` | Body text |
| Secondary text | `#6B7280` | Subtitles, descriptions |
| Background | `#F5F6F8` | Page background, alternating table rows |
| Border | `#E2E4E9` | Card and table borders |

## Running Locally

```bash
npm install
npm run dev
# Open http://localhost:3002
```

## Deployment

- **Production:** Push to `main` → auto-deploys to [sops-mwc-2026-2027.vercel.app](https://sops-mwc-2026-2027.vercel.app)
- **Preview:** Push a branch → Vercel creates a preview URL (check the GitHub PR or Vercel dashboard)
- **No manual deploy needed.** Vercel handles everything.

## Questions

Ask your manager, Rob, or AJ.

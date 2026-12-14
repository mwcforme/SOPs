import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllSOPs, getSOPBySlug } from "@/lib/get-sops";
import { renderMarkdown } from "@/lib/markdown";

export function generateStaticParams() {
  return getAllSOPs().map((sop) => ({ slug: sop.slug }));
}

export default async function SOPPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sop = getSOPBySlug(slug);
  if (!sop) notFound();

  const html = renderMarkdown(sop.content);

  return (
    <main className="content">
      <Link href="/" className="back-link">← All SOPs</Link>
      <article className="sop-article" dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}

import Link from "next/link";
import { getAllSOPs } from "@/lib/get-sops";

export default function Home() {
  const sops = getAllSOPs();
  return (
    <main className="content">
      <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 16 }}>All Procedures</h2>
      {sops.map((sop) => (
        <Link key={sop.slug} href={`/${sop.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
          <div className="sop-card">
            <h3>{sop.title}</h3>
            <p>{sop.slug.replace(/-/g, " ")}</p>
          </div>
        </Link>
      ))}
    </main>
  );
}

import Image from "next/image";
import type { Project } from "@/types";
export function Preview({ project: p }: { project: Project }) {
  return (
    <div className={"preview " + p.slug}>
      {p.image ? (
        <Image
          fill
          sizes="(max-width: 700px) 100vw, 600px"
          src={p.image}
          alt={p.imageAlt ?? p.title}
        />
      ) : (
        <small>Preview pending</small>
      )}
    </div>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

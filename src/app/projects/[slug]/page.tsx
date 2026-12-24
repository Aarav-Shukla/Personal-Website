import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { Preview, Tags } from "@/components/projects/Preview";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await getProject(props);
  return { title: p.title, description: p.summary };
}
export default async function Project(props: Props) {
  const p = await getProject(props);
  const topics = {
    Problem: p.problem,
    Solution: p.solution,
    Architecture: p.architecture,
    "Engineering decisions": p.decisions,
    "Technical challenges": p.challenges,
    "Trade-offs": p.tradeoffs,
    "My contributions": p.contributions,
    "Results and lessons": p.results,
  };
  return (
    <article className="study">
      <Link href="/#projects">
        <ArrowLeft />
        All projects
      </Link>
      <small>{p.status}</small>
      <h1>{p.title}</h1>
      <p>{p.overview}</p>
      <div className="flex gap-5 my-6">
        {p.repo && (
          <a href={p.repo}>
            Repository
            <ArrowUpRight />
          </a>
        )}
        {p.demo && (
          <a href={p.demo}>
            Live demo
            <ArrowUpRight />
          </a>
        )}
      </div>
      <Preview project={p} />
      <h2>Technology stack</h2>
      {p.stack.length ? (
        <Tags items={p.stack} />
      ) : (
        <p>Stack pending confirmation</p>
      )}
      {Object.entries(topics).map(
        ([title, body]) =>
          body && (
            <div key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
              {title === "Architecture" &&
                (p.diagram ? (
                  <Image
                    width={800}
                    height={450}
                    src={p.diagram}
                    alt={p.title + " architecture"}
                  />
                ) : (
                  <small>Diagram pending</small>
                ))}
            </div>
          ),
      )}
    </article>
  );
}

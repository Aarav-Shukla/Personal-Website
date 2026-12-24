import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  GraduationCap,
  CodeXml,
  Telescope,
  Plus,
  ArrowUpRight,
  Database,
  Trophy,
  TennisBall,
  Headphones,
  ChefHat,
  Gamepad2,
} from "lucide-react";
import { personal as p } from "@/data/personal";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { Contacts } from "@/components/layout/Shell";
import { Reveal } from "@/components/layout/Controls";
import Skyline from "@/components/sections/Skyline";
import Activity from "@/components/sections/Activity";
import { Preview, Tags } from "@/components/projects/Preview";
export const revalidate = 3600;
const interestIcons: Record<string, typeof Trophy> = {
  "Fantasy Football": Trophy,
  Tennis: TennisBall,
  Music: Headphones,
  Cooking: ChefHat,
  Fortnite: Gamepad2,
  Vibecoding: CodeXml,
};
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="location">
            <MapPin size={16} />
            {p.location}
          </div>
          <h1>
            Hey, I’m {p.name}
            <span>.</span>
          </h1>
          <p className="bio">
            I study <strong>{p.degree}</strong> at the{" "}
            <strong>{p.school}</strong>. {p.intro}
          </p>
          <Contacts />
        </div>
        {p.portrait ? (
          <Image
            className="portrait"
            src={p.portrait}
            width={300}
            height={300}
            alt={p.name}
          />
        ) : (
          <Skyline />
        )}
      </section>
      <section id="currently">
        <h2>
          <i />
          Currently
        </h2>
        <div className="now">
          <div className="facts">
            <p>
              <GraduationCap />
              {p.studying}
            </p>
            <p>
              <CodeXml />
              {p.building}
            </p>
            <p>
              <Telescope />
              {p.exploring}
            </p>
          </div>
          <Activity />
        </div>
      </section>
      <section id="experience">
        <Reveal>
          <h2>Experience</h2>
          {experience.map((job) => (
            <article
              className={job.featured ? "job featured" : "job"}
              key={job.company + job.start}
            >
              {job.logo ? (
                <Image
                  className="employer"
                  width={48}
                  height={48}
                  alt=""
                  src={job.logo}
                />
              ) : (
                <div className="logo" aria-label="Logo placeholder">
                  {job.company[0]}
                </div>
              )}
              <div>
                <div className="row">
                  <h3>{job.company}</h3>
                  <small>
                    {job.start || "Dates pending"}
                    {job.end && " – " + job.end}
                  </small>
                </div>
                <strong>{job.role}</strong> <small>{job.location}</small>
                <p>{job.description}</p>
                <Tags items={job.technologies} />
                {!!job.accomplishments.length && (
                  <details open={job.featured}>
                    <summary>
                      <Plus />
                      Work details
                    </summary>
                    {job.accomplishments.map((a) => (
                      <p key={a}>{a}</p>
                    ))}
                  </details>
                )}
              </div>
            </article>
          ))}
        </Reveal>
      </section>
      <section id="projects">
        <Reveal>
          <h2>Selected projects</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Link
                className="card"
                key={project.slug}
                href={"/projects/" + project.slug}
              >
                <Preview project={project} />
                <small>{project.status}</small>
                <h3 className="row">
                  {project.title}
                  <ArrowUpRight />
                </h3>
                <p>{project.summary}</p>
                <Tags items={project.stack} />
              </Link>
            ))}
          </div>
        </Reveal>
      </section>
      <section id="toolkit">
        <Reveal>
          <h2>Technical toolkit</h2>
          {Object.entries(skills).map(([name, group]) => (
            <div key={name} className="skill">
              <strong>{name}</strong>
              <div>
                {group.map(([label, icon]) => (
                  <span key={label}>
                    {icon !== "database" ? (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d={icon.path} />
                      </svg>
                    ) : (
                      <Database />
                    )}
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </Reveal>
      </section>
      <section id="about">
        <Reveal>
          <h2>About</h2>
          <div className="about">
            <div>
              <strong>{p.school}</strong>
              <p>{p.degree}</p>
              <small>{p.education}</small>
            </div>
            <div>
              <h3>Interests</h3>
              <ul className="interests">
                {p.interests.map((label) => {
                  const Icon = interestIcons[label];
                  return (
                    <li key={label}>
                      {Icon && <Icon aria-hidden />}
                      {label}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="gallery">
            {p.photos.map((photo) => (
              <div key={photo.src} className="photo">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 699px) 60vw, (max-width: 1080px) 33vw, 332px"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}

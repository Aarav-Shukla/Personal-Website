import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, FileText } from "lucide-react";
import { siGithub } from "simple-icons";
import { contacts, personal, sections } from "@/data/personal";
import { Controls } from "./Controls";
export function GithubMark() {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d={siGithub.path} />
    </svg>
  );
}
const icons = [
  <GithubMark key="gh" />,
  <b className="linked" key="in">
    in
  </b>,
  <Mail key="mail" />,
  <FileText key="file" />,
];
export function Contacts() {
  return (
    <div className="contacts">
      {contacts.map(({ label, href }, i) =>
        href ? (
          <a key={label} href={href}>
            {icons[i]}
            {label}
            <ArrowUpRight size={13} />
          </a>
        ) : (
          <span
            key={label}
            className="missing"
            tabIndex={0}
            data-tip={label + " unavailable"}
          >
            {icons[i]}
            {label}
            <span className="sr-only"> unavailable</span>
          </span>
        ),
      )}
    </div>
  );
}
export function Header() {
  return (
    <header>
      <div className="wrap flex items-center">
        <Link className="brand mr-auto" href="/#home">
          {personal.initials}
          <span>.</span>
        </Link>
        <nav aria-label="Main">
          {sections.map((s) => (
            <a href={"/#" + s.toLowerCase()} key={s}>
              {s}
            </a>
          ))}
          {personal.resume ? (
            <a href={personal.resume}>
              Resume <ArrowUpRight size={14} />
            </a>
          ) : (
            <span
              tabIndex={0}
              className="missing"
              data-tip="Resume unavailable"
            >
              Resume<span className="sr-only"> unavailable</span>
            </span>
          )}
        </nav>
        <Controls />
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="wrap" id="contact">
      <h2>Get in touch</h2>
      <Contacts />
      <div className="flex justify-between mt-12 text-sm muted">
        <span>
          © {new Date().getFullYear()} {personal.name}
        </span>
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </div>
    </footer>
  );
}

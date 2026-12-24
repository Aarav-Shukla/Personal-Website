"use client";
import { ThemeProvider, useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Moon, Sun, Menu, X, Command, ArrowUpRight } from "lucide-react";
import { contacts, sections } from "@/data/personal";
import { projects } from "@/data/projects";
import { animate } from "motion/mini";
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        animate(
          node,
          { transform: ["translateY(9px)", "translateY(0px)"] },
          { duration: 0.42 },
        );
      }
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
const items = [
  ...sections
    .concat(["Currently", "Toolkit", "Contact"])
    .map((label) => ({ label, href: "/#" + label.toLowerCase() })),
  ...projects.map((p) => ({ label: p.title, href: "/projects/" + p.slug })),
  ...contacts,
];
export function Controls() {
  const { resolvedTheme, setTheme } = useTheme();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, search] = useState("");
  function toggle() {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }
  function open() {
    search("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, []);
  const results = [...items, { label: "Switch theme", href: "theme" }].filter(
    (i) => i.label.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <button
        className="shortcut"
        onClick={open}
        aria-label="Open command palette"
        aria-keyshortcuts="Control+k Meta+k"
      >
        <Command size={14} /> K
      </button>
      <button className="toggle" aria-label="Switch theme" onClick={toggle}>
        <Moon className="moon" />
        <Sun className="sun" />
      </button>
      <button className="mobile" aria-label="Open menu" onClick={open}>
        <Menu />
      </button>
      <dialog
        ref={dialog}
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          const options = Array.from(
            dialog.current!.querySelectorAll<HTMLElement>(
              "input, a, button.action",
            ),
          );
          const index = options.indexOf(e.target as HTMLElement);
          if (e.key === "Enter" && index === 0) {
            e.preventDefault();
            options[1]?.click();
          }
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            options[
              (index + (e.key === "ArrowDown" ? 1 : -1) + options.length) %
                options.length
            ]?.focus();
          }
        }}
      >
        <div className="p-3">
          <div className="flex border-b mb-2">
            <input
              aria-label="Search commands"
              placeholder="Find a page or action…"
              className="p-3 min-w-0 flex-1"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {results.map(({ label, href }) =>
            href === "theme" ? (
              <button
                className="action"
                key={label}
                onClick={() => {
                  toggle();
                  dialog.current?.close();
                }}
              >
                {label}
              </button>
            ) : href ? (
              <a
                key={label}
                className="action"
                href={href}
                onClick={() => dialog.current?.close()}
              >
                {label}
                <ArrowUpRight />
              </a>
            ) : (
              <span className="action muted" key={label}>
                {label} · unavailable
              </span>
            ),
          )}
          {!results.length && <p className="p-3">No matching commands</p>}
        </div>
      </dialog>
    </>
  );
}

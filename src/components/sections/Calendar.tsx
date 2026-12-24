"use client";
import { useState } from "react";
import type { activity } from "@/lib/github";
export default function Calendar({
  days,
  total,
}: NonNullable<Awaited<ReturnType<typeof activity>>>) {
  const [index, set] = useState(days.length - 1);
  const [show, display] = useState(false);
  return (
    <>
      <div
        className="calendar"
        onMouseLeave={() => display(false)}
        onBlur={() => display(false)}
      >
        {days.map((d, i) => {
          const label =
            d.date +
            " · " +
            d.contributionCount +
            " contribution" +
            (d.contributionCount === 1 ? "" : "s");
          return (
            <button
              key={d.date}
              tabIndex={index === i ? 0 : -1}
              aria-label={label}
              data-level={d.level}
              style={{ gridRow: d.weekday + 1 }}
              onFocus={() => {
                set(i);
                display(true);
              }}
              onMouseEnter={() => {
                set(i);
                display(true);
              }}
              onClick={() => {
                set(i);
                display(true);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") display(false);
                const offset: Record<string, number> = {
                  ArrowUp: -1,
                  ArrowDown: 1,
                  ArrowLeft: -7,
                  ArrowRight: 7,
                  Home: -i,
                  End: days.length - 1 - i,
                };
                if (e.key in offset) {
                  e.preventDefault();
                  (
                    e.currentTarget.parentElement?.children[
                      i + offset[e.key]
                    ] as HTMLElement
                  )?.focus();
                }
              }}
            >
              {show && index === i && <span className="tip">{label}</span>}
            </button>
          );
        })}
      </div>
      <small>
        {total.toLocaleString("en-US")} contributions in the last year
      </small>
    </>
  );
}

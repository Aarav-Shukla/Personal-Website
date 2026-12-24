import "server-only";
type Day = {
  date: string;
  weekday: number;
  contributionCount: number;
  contributionLevel: string;
};
type Calendar = {
  totalContributions: number;
  weeks: { contributionDays: Day[] }[];
};
const levels = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];
// GitHub's signed-out calendar pairs each date cell with a separate tooltip.
// Reject partial markup rather than counting missing days as zero.
async function publicCalendar(login: string) {
  const response = await fetch(
    `https://github.com/users/${encodeURIComponent(login)}/contributions`,
    {
      headers: { "Accept-Language": "en-US" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    },
  );
  if (!response.ok) return null;
  const html = await response.text();
  const totalText = html.match(
    /id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\s+in the last year/i,
  )?.[1];
  if (!totalText) return null;
  const total = Number(totalText.replaceAll(",", ""));
  const counts = new Map<string, number>();
  for (const [, id, count] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi,
  )) {
    counts.set(
      id,
      count.toLowerCase() === "no" ? 0 : Number(count.replaceAll(",", "")),
    );
  }
  const days: (Omit<Day, "contributionLevel"> & { level: number })[] = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = cell.match(/data-date="(\d{4}-\d\d-\d\d)"/)?.[1];
    const level = Number(cell.match(/data-level="([0-4])"/)?.[1]);
    const contributionCount = counts.get(
      cell.match(/\bid="([^"]+)"/)?.[1] ?? "",
    );
    if (!date || !Number.isInteger(level) || contributionCount === undefined)
      return null;
    const weekday = new Date(date).getUTCDay();
    if (!Number.isInteger(weekday)) return null;
    days.push({ date, weekday, contributionCount, level });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  if (
    days.length < 365 ||
    days.length > 371 ||
    days.some(
      (d, i) =>
        i > 0 && Date.parse(d.date) - Date.parse(days[i - 1].date) !== 86400000,
    ) ||
    days.reduce((sum, d) => sum + d.contributionCount, 0) !== total
  )
    return null;
  return { login, total, days };
}
export async function activity() {
  const { GITHUB_TOKEN: token, GITHUB_USERNAME: login } = process.env;
  if (!login || !/^[a-z0-9-]{1,39}$/i.test(login)) return null;
  try {
    if (!token) return await publicCalendar(login);
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `query Activity($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount contributionLevel}}}}}}`,
        variables: { login },
      }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return null;
    const result = await response.json();
    const calendar: Calendar =
      result.data?.user?.contributionsCollection?.contributionCalendar;
    if (
      result.errors ||
      !calendar?.weeks?.length ||
      !Number.isInteger(calendar.totalContributions)
    )
      return null;
    const days = calendar.weeks.flatMap((w) =>
      w.contributionDays.map((d) => ({
        ...d,
        level: levels.indexOf(d.contributionLevel),
      })),
    );
    if (
      !days.length ||
      days.some(
        (d) =>
          d.level < 0 ||
          !Number.isInteger(d.contributionCount) ||
          !/^\d{4}-\d\d-\d\d$/.test(d.date),
      )
    )
      return null;
    return { total: calendar.totalContributions, days, login };
  } catch {
    return null;
  }
}

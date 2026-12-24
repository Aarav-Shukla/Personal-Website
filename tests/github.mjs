import { test } from "node:test";
import assert from "node:assert/strict";
import { activity } from "../src/lib/github.ts";

test("Missing username skips GitHub", async (t) => {
  delete process.env.GITHUB_USERNAME;
  delete process.env.GITHUB_TOKEN;
  const request = t.mock.method(globalThis, "fetch", async () => {
    throw Error();
  });
  assert.equal(await activity(), null);
  assert.equal(request.mock.callCount(), 0);
});
test("The public calendar joins dates with tooltips and rejects incomplete results", async (t) => {
  process.env.GITHUB_USERNAME = "test";
  delete process.env.GITHUB_TOKEN;
  const days = Array.from({ length: 365 }, (_, i) =>
    new Date(Date.UTC(2025, 0, i + 1)).toISOString().slice(0, 10),
  );
  const html =
    '<h2 id="js-contribution-activity-description">1 contribution in the last year</h2>' +
    days
      .map(
        (date, i) =>
          `<td id="d${i}" data-level="${i === 0 ? 4 : 0}" data-date="${date}"></td><tool-tip for="d${i}">${i === 0 ? "1 contribution" : "No contributions"} on ${date}</tool-tip>`,
      )
      .reverse()
      .join("");
  const request = t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(html),
  );
  const result = await activity();
  assert.equal(result.total, 1);
  assert.equal(result.days[0].contributionCount, 1);
  assert.equal(result.days[0].weekday, 3);
  assert.equal(
    request.mock.calls[0].arguments[0],
    "https://github.com/users/test/contributions",
  );
  request.mock.mockImplementation(
    async () => new Response(html.replace('for="d1"', 'for="other"')),
  );
  assert.equal(await activity(), null);
});
test("API failures and missing calendars stay unavailable", async (t) => {
  process.env.GITHUB_USERNAME = "test";
  process.env.GITHUB_TOKEN = "fixture";
  for (const response of [
    new Response(null, { status: 403 }),
    Response.json({ errors: [{}] }),
    Response.json({ data: { user: null } }),
    null,
  ]) {
    t.mock.method(globalThis, "fetch", async () => {
      if (!response) throw Error("timeout");
      return response;
    });
    assert.equal(await activity(), null);
    t.mock.restoreAll();
  }
});
test("A real zero is distinct from an unavailable day", async (t) => {
  process.env.GITHUB_USERNAME = "test";
  process.env.GITHUB_TOKEN = "fixture";
  const day = {
    date: "2026-01-01",
    weekday: 4,
    contributionCount: 0,
    contributionLevel: "NONE",
  };
  const contributionCalendar = {
    totalContributions: 0,
    weeks: [{ contributionDays: [day] }],
  };
  const request = t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      data: { user: { contributionsCollection: { contributionCalendar } } },
    }),
  );
  assert.deepEqual(await activity(), {
    total: 0,
    login: "test",
    days: [{ ...day, level: 0 }],
  });
  const [, options] = request.mock.calls[0].arguments;
  assert.equal(options.next.revalidate, 3600);
  assert.equal(options.headers.Authorization, "Bearer fixture");
  assert.equal(JSON.parse(options.body).variables.login, "test");
});

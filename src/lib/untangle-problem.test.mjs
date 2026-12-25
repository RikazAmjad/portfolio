// Run with: node --test src/lib/untangle-problem.test.mjs
// A pretend AI service on this computer answers, so nothing is sent out and nothing is paid for.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { after, before, beforeEach, test } from "node:test";

const GOOD = { clear: true, knot: "a", build: "b", first: "c" };
const PROBLEM = "I copy orders from WhatsApp into Excel every evening.";
let server, asked, reply, untangleProblem, copy = 0;

const says = (value, stop_reason = "end_turn") => [200, { id: "m", type: "message", role: "assistant", model: "x", stop_reason, usage: { input_tokens: 1, output_tokens: 1 }, content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value) }] }];

before(async () => {
  server = createServer((req, res) => {
    let body = "";
    req.on("data", (d) => (body += d)).on("end", () => {
      asked.push(JSON.parse(body));
      const [status, json] = reply();
      res.writeHead(status, { "content-type": "application/json", "retry-after-ms": "1" }).end(JSON.stringify(json));
    });
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());
beforeEach(async () => {
  asked = [];
  reply = () => says(GOOD);
  process.env.ANTHROPIC_API_KEY = "test";
  console.error = () => {};
  ({ untangleProblem } = await import(`./untangle-problem.ts?copy=${copy++}`)); // a fresh copy, so the limits start at zero
});

test("returns the three parts and sends the problem as plain text", async () => {
  assert.deepEqual(await untangleProblem(`  ${PROBLEM} `, "a"), { knot: "a", build: "b", first: "c" });
  assert.deepEqual(asked[0].messages, [{ role: "user", content: PROBLEM }]);
});
test("bad input never reaches the AI", async () => {
  for (const bad of ["", "too short", "x".repeat(601), {}, null, undefined]) assert.equal(await untangleProblem(bad, "a"), "invalid");
  assert.equal(asked.length, 0);
});
test("something that isn't a problem, or is refused, comes back as unclear", async () => {
  reply = () => says({ clear: false, knot: "", build: "", first: "" });
  assert.equal(await untangleProblem(PROBLEM, "a"), "unclear");
  reply = () => says("", "refusal");
  assert.equal(await untangleProblem(PROBLEM, "a"), "unclear");
});
test("one visitor stops at 5 a day, even if every call failed", async () => {
  reply = () => [400, { type: "error", error: { type: "invalid_request_error", message: "no" } }];
  for (let i = 0; i < 5; i++) assert.equal(await untangleProblem(PROBLEM, "a"), "failed");
  assert.equal(await untangleProblem(PROBLEM, "a"), "limit");
  assert.equal(asked.length, 5);
  reply = () => says(GOOD);
  assert.equal((await untangleProblem(PROBLEM, "b")).knot, "a");
});
test("everyone together stops at 60 a day, and it opens again a day later", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: 1e12 });
  await Promise.all(Array.from({ length: 80 }, (_, i) => untangleProblem(PROBLEM, `v${i}`)));
  assert.equal(asked.length, 60);
  t.mock.timers.tick(24 * 60 * 60 * 1000 + 1);
  assert.equal((await untangleProblem(PROBLEM, "v0")).knot, "a");
});
test("broken, cut off, empty or missing answers all report failure", async () => {
  const cases = [() => says("{oops"), () => says(GOOD, "max_tokens"), () => says("", "schema_enforcement_failed"), () => says({ ...GOOD, build: " " }), () => [529, { type: "error", error: { type: "overloaded_error", message: "busy" } }]];
  for (const [i, bad] of cases.entries()) {
    reply = bad;
    assert.equal(await untangleProblem(PROBLEM, `v${i}`), "failed");
  }
});
test("no key reports failure and the visitor's text is never logged", async () => {
  const logged = [];
  console.error = (...a) => logged.push(a.map(String).join(" "));
  reply = () => [401, { type: "error", error: { type: "authentication_error", message: PROBLEM } }];
  assert.equal(await untangleProblem(PROBLEM, "a"), "failed");
  delete process.env.ANTHROPIC_API_KEY;
  assert.equal(await untangleProblem(PROBLEM, "a"), "failed");
  assert.equal(logged.length, 2);
  assert.ok(!logged.join().includes("WhatsApp"));
});

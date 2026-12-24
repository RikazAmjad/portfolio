// Run with: node --test src/app/send-message.test.mjs
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { sendMessage } from "./send-message.ts";

let calls, answer;
beforeEach(() => {
  calls = [];
  answer = () => new Response("{}", { status: 200 });
  process.env.RESEND_API_KEY = "test";
  console.error = () => {};
  globalThis.fetch = async (url, init) => { calls.push({ url, body: JSON.parse(init.body) }); return answer(); };
});

test("sends, and replies go to the visitor", async () => {
  assert.equal(await sendMessage(" a@b.co ", " Hi \n there ", ""), "sent");
  assert.equal(calls[0].body.reply_to, "a@b.co");
  assert.equal(calls[0].body.text, "Hi \n there");
});
test("bad input never reaches the mail service", async () => {
  for (const [from, text] of [["", "x"], ["nope", "x"], ["a@b.co\nBcc: c@d.co", "x"], ["a@b.co,c@d.co", "x"], ["a@b.co", "  "], ["a@b.co", "x".repeat(1501)], [{}, "x"]]) {
    assert.equal(await sendMessage(from, text, ""), "invalid");
  }
  assert.equal(calls.length, 0);
});
test("a bot is told it worked but nothing is sent", async () => {
  assert.equal(await sendMessage("a@b.co", "spam", "http://spam"), "sent");
  assert.equal(calls.length, 0);
});
test("refusal, no network and no key all report failure", async () => {
  answer = () => new Response("quota", { status: 429 });
  assert.equal(await sendMessage("a@b.co", "x", ""), "failed");
  answer = () => { throw new Error("offline"); };
  assert.equal(await sendMessage("a@b.co", "x", ""), "failed");
  delete process.env.RESEND_API_KEY;
  assert.equal(await sendMessage("a@b.co", "x", ""), "failed");
});

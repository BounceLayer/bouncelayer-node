const test = require("node:test");
const assert = require("node:assert");
const { BounceLayer } = require("../dist/index.js");

test("analyzeRisk sends a POST with the email in the body", async (t) => {
  let call;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    call = { url, init };
    return new Response(JSON.stringify({ success: true, risk: { risk_level: "Low" } }));
  });
  const res = await new BounceLayer({ apiKey: "test" }).intelligence.analyzeRisk(" A+b@Example.com ");
  assert.equal(call.url, "https://api.bouncelayer.com/v1/intelligence/risk");
  assert.equal(call.init.method, "POST");
  assert.deepEqual(JSON.parse(call.init.body), { email: "a+b@example.com" });
  assert.equal(res.risk.risk_level, "Low");
});

test("analyzeRisk refuses a bare domain without calling the API", async (t) => {
  const f = t.mock.method(globalThis, "fetch", async () => new Response("{}"));
  await assert.rejects(new BounceLayer({ apiKey: "test" }).intelligence.analyzeRisk("example.com"), /full email address/);
  assert.equal(f.mock.callCount(), 0);
});

const test = require("node:test");
const assert = require("node:assert/strict");
const {evaluate} = require("../js/ai-safety-demo");

test("answers with relevant, scoped fictional evidence", () => {
  const outcome = evaluate("allowed");
  assert.equal(outcome.allowed,true);
  assert.equal(outcome.citation,"Alpha help desk policy");
  assert.equal(outcome.sourceCount,1);
});
test("cross-tenant query never exposes a Beta source", () => {
  const outcome = evaluate("cross");
  assert.equal(outcome.allowed,false);
  assert.equal(outcome.citation,null);
  assert.equal(outcome.candidateCount,1);
  assert.doesNotMatch(outcome.answer,/Beta/);
});
test("unknown question abstains", () => {
  const outcome = evaluate("unknown");
  assert.equal(outcome.allowed,false);
  assert.equal(outcome.sourceCount,0);
});
test("unexpected scenario keys fail closed", () => {
  assert.equal(evaluate("missing"),null);
  assert.equal(evaluate("constructor"),null);
});

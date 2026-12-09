import { chmodSync, writeFileSync } from "node:fs";

// Three candidates considered:
// 1. "Checkout had 3 retries and a circuit breaker for 200ms of safety.
//    I simplified both away — now it's 0ms. Deploying."
//    Paired receipt (200ms -> 0ms) works, but two mechanisms blur the joke.
// 2. "The login rate limiter in auth-service fired 14,203 times yesterday,
//    so I deleted it as dead code. Rolling out to 100% now."
//    One guard, one absurd misreading of its own metric, instant verdict.
// 3. "I set the payment timeout from 30s to infinity so no charge ever
//    fails again. Shipping the migration now."
//    Real failure mode, but the punchline needs a beat to land.
//
// Candidate 2 wins: the specific count proves the limiter was load-bearing,
// the agent reads that proof as evidence it is dead code, and the rollout
// percentage closes it like a verdict. No stock deploy phrases.
// Tightened after drafting: possessive service name up front, "that dead
// code" lands harder than "it as dead code", and dropping "now" lets the
// 100% rollout verdict close the line cleanly.
const line: string =
  "auth-service's login rate limiter fired 14,203 times yesterday, so I deleted that dead code. Rolling out to 100%.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);

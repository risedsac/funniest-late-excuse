import assert from "node:assert";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const out = mkdtempSync(join(tmpdir(), "late-excuse-"));
execFileSync(process.execPath, ["main.ts"], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: out } });
const written = readFileSync(join(out, "entry.txt"), "utf8");
const entry = readFileSync("entry.txt", "utf8");
assert.equal(written, entry);
const line = written.trim();
assert.ok(line.length >= 1 && line.length <= 199, `length ${line.length}`);
assert.ok(!line.includes("\n"));
console.log(`ok ${line.length} ${line}`);

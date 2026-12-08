// The GPS Has No Idea Where You Are
// Writes exactly one line, in the voice of a GPS unit, to the file the judge reads.
//
// Run:  MAKEFUN_OUTPUT_DIR=out node main.ts
// The grader runs the same file as `node main.ts` with /output ready, so the default
// output directory is /output when the environment does not name one.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE = "Your route is clear. So is your need for more directions.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;
const FILE_NAME = "entry.txt";

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") return fromEnv;
  return "/output";
}

function fail(message: string): never {
  process.stderr.write(`entry: ${message}\n`);
  process.exit(1);
}

function main(): void {
  const trimmed = LINE.trim();
  if (trimmed.length < MIN_CHARS || trimmed.length > MAX_CHARS) {
    fail(`line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${trimmed.length}`);
  }
  if (trimmed.trim() === "") fail("line is only white space");

  const dir = outputDirectory();
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  const target = join(dir, FILE_NAME);
  writeFileSync(target, trimmed + "\n", "utf8");

  const back = readFileSync(target, "utf8");
  const written = back.replace(/\n$/, "");
  if (written !== trimmed) fail("read-back does not match the line");
  if (Buffer.byteLength(back, "utf8") > MAX_CHARS + 1) fail("output is larger than the limit");

  process.stdout.write(`wrote ${trimmed.length} characters to ${target}\n`);
  void dirname;
}

main();

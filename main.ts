// The One-Liner Room entry: a single original programmer joke, written
// out to entry.txt by a tiny fixed program. Nothing here varies between
// runs — no clock reads, no random values, no network calls — so the
// bytes the grader sees are identical every single time. The grader
// points MAKEFUN_OUTPUT_DIR at its own output folder; running by hand
// without that variable drops the file into a local out/ folder instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The setup leans on a real command every developer knows — git blame
// prints who last touched each line — and the punchline lands on the
// final clause: the blame points at the speaker for a commit written
// two years before they even joined the team. It is the classic
// "blame says it was you" meme, flipped into an impossibility, and it
// needs no setup beyond the command name itself: any programmer who
// has ever chased a bug through history recognises the scene at once.
const JOKE =
  "git blame says I wrote the bug — in a commit from 2019, two years before I joined.";

// Refuse to emit an entry the gate would throw out: anything longer
// than 140 characters, or a file holding nothing but whitespace.
function assertGateOk(text: string): void {
  if (text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside 1..140 characters`);
  }
}
assertGateOk(JOKE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file must contain exactly the one sentence,
// byte for byte, so the judge reads the joke and nothing else.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

// Cold Email Formula Any Sales Team Can Send
// Zero dependencies: Node built-ins only.
import { mkdirSync, writeFileSync, chmodSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

// Step 1: Define the reusable formula. Six blanks ({{...}}) are the only
// things a rep fills in; everything else is copy-paste ready for any product.
const lines: string[] = [
  "COLD EMAIL FORMULA — fill 6 blanks, send for any product",
  "",
  "SUBJECT (pick 1, keep lowercase):",
  "1. {{company}} + {{outcome}}?",
  "2. quick idea for {{team}}",
  "3. saw {{trigger}} — one thought",
  "4. {{first_name}}, worth 12 min?",
  "",
  "Hi {{first_name}} — saw {{trigger: e.g. 2nd location opened / 3 reps hired}}. Teams then usually hit {{pain: the bottleneck it creates}}.",
  "",
  "We help {{peer_type}} get {{outcome}} without {{usual_cost}}: {{proof: peer + number, e.g. Acme: onboarding 3 weeks → 4 days}}.",
  "",
  "Open to a 12-min look {{cta_time: Tue 10:10 or Wed 14:40}}? I'll show exactly how it'd work for {{company}} — if it's not relevant, say so and I'll close the loop.",
  "",
  "— {{your_name}}, {{title}}",
  "",
  "FOLLOW-UP (day 3, add value — never 'just checking in'):",
  "Subject: {{resource}} for {{company}}",
  "{{first_name}}, made you a 1-page {{resource: teardown/checklist}} on {{pain}} — want it? No pitch attached. If {{pain}} isn't a priority, reply 'later' and I'll return in {{month}}.",
];

// Step 2: Join into one plain-text entry with a trailing newline.
const text = lines.join("\n") + "\n";

// Step 3: Validate the competition gate locally (1..1000 characters).
const charCount = [...text].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${charCount}`);
}
console.log(`formula ready: ${charCount} characters`);

// Step 4: Resolve the output directory (grader sets MAKEFUN_OUTPUT_DIR).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents so reruns are deterministic; never remove or
// chmod the output directory itself (it may be a grader-provided mount).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Step 5: Write entry.txt and make it readable; never touch the dir itself.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath}`);

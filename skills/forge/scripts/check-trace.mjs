#!/usr/bin/env node
// forge trace check: every requirement in SPEC.md is owned by exactly one
// phase in PLAN.md, the traceability table agrees, tasks have files and
// proof, and progress is reported honestly. Zero dependencies; Windows/Linux.
// Usage: node check-trace.mjs SPEC.md PLAN.md
// Exit codes: 0 passed, 1 failed, 2 file missing.
import { readFileSync } from "node:fs";

const [specPath = "SPEC.md", planPath = "PLAN.md"] = process.argv.slice(2);
const STATUSES = ["todo", "doing", "done", "partial", "blocked"];

function read(path) {
  try {
    return readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  } catch {
    console.error(`ERROR: cannot read ${path}`);
    process.exit(2);
  }
}

// "R-1", "R-01", "R-001" are the same requirement.
const norm = (n) => `R-${String(parseInt(n, 10)).padStart(2, "0")}`;

// Finds IDs and ranges: R-01, R-3..R-5, R-03–R-05, R-03 to R-05.
function idsIn(text) {
  const out = [];
  const re = /R-(\d+)(?:\s*(?:\.\.|–|—|-|to|до)\s*R-(\d+))?/gi;
  let m;
  while ((m = re.exec(text))) {
    const a = parseInt(m[1], 10);
    const b = m[2] ? parseInt(m[2], 10) : a;
    for (let i = Math.min(a, b); i <= Math.max(a, b); i++) out.push(norm(i));
  }
  return out;
}

const cells = (line) => line.split("|").slice(1, -1).map((c) => c.trim());
const clean = (s) => s.replace(/[`*_]/g, "").replace(/[^\p{L}\p{N}\s.-]/gu, "").trim().toLowerCase();

const spec = read(specPath);
const plan = read(planPath);
const errors = [];

// 1. Requirements: table rows in SPEC.md whose first cell is an R-id.
const specIds = [];
for (const line of spec.split("\n")) {
  const m = line.match(/^\|\s*[`*]*R-(\d+)[`*]*\s*\|/);
  if (m) specIds.push(norm(m[1]));
}
if (specIds.length === 0) errors.push(`no requirement rows like "| R-01 | ..." in ${specPath}`);
for (const id of new Set(specIds.filter((id, i) => specIds.indexOf(id) !== i)))
  errors.push(`${id} is defined more than once in ${specPath}`);
const specSet = new Set(specIds);

// Dropped requirements ("- R-04 — why" under "## Dropped") must stay dropped.
let inDropped = false;
for (const line of spec.split("\n")) {
  if (/^##\s/.test(line)) { inDropped = /^##\s+[*_]*Dropped/i.test(line); continue; }
  const m = inDropped && line.match(/^\s*[-*]\s*[`*]*R-(\d+)/);
  if (m && specSet.has(norm(m[1]))) errors.push(`${norm(m[1])} is under "Dropped" but still in the requirements table; use a new ID`);
}

// 2. Phases, Covers lines and task rows.
const owner = new Map(); // id -> [phases]
const phases = [];
let phase = null;
let inTrace = false;
for (const line of plan.split("\n")) {
  const h = line.match(/^#{2,3}\s+[*_]*Phase\s+([\w.]+)/i);
  if (h) { phase = h[1]; phases.push(phase); inTrace = false; continue; }
  if (/^##\s+[*_]*Traceability/i.test(line)) { inTrace = true; phase = null; continue; }
  if (/^##\s/.test(line)) { inTrace = false; phase = null; continue; }
  if (phase && /^\s*[*_]*Covers[*_]*\s*:/i.test(line)) {
    for (const id of idsIn(line.split(":").slice(1).join(":"))) {
      if (!owner.has(id)) owner.set(id, []);
      owner.get(id).push(phase);
    }
  }
  // Task rows: first cell like 1.1 / 2.3
  if (phase && /^\|\s*\d+\.\d+\s*\|/.test(line)) {
    const c = cells(line);
    const task = c[0];
    if (c.length >= 6) {
      if (!c[1]) errors.push(`task ${task} (Phase ${phase}) has no files`);
      if (!c[5]) errors.push(`task ${task} (Phase ${phase}) has no proof`);
      for (const id of idsIn(c[3] || "")) if (!specSet.has(id)) errors.push(`task ${task} names ${id}, which is not in ${specPath}`);
    } else {
      errors.push(`task ${task} (Phase ${phase}) row has ${c.length} columns; expected Files | Action | Why | Risk | Proof`);
    }
  }
}
if (phases.length === 0) errors.push(`no "## Phase N" headings in ${planPath}`);
if (owner.size === 0) {
  errors.push(`no "Covers:" lines in ${planPath}; each phase must list the requirements it owns`);
} else {
  for (const id of specSet) {
    const ph = owner.get(id) || [];
    if (ph.length === 0) errors.push(`${id} is not owned by any phase ("Covers:")`);
    if (ph.length > 1) errors.push(`${id} is owned by more than one phase: ${ph.join(", ")}`);
  }
  for (const id of owner.keys()) if (!specSet.has(id)) errors.push(`${id} is in a "Covers:" line but not in ${specPath}`);
}

// 3. Traceability table.
const rows = new Map();
const traceStart = plan.search(/^##\s+[*_]*Traceability/im);
if (traceStart === -1) {
  errors.push(`no "## Traceability" section in ${planPath}`);
} else {
  for (const line of plan.slice(traceStart).split("\n").slice(1)) {
    if (/^##\s/.test(line)) break;
    const m = line.match(/^\|\s*[`*]*R-(\d+)[`*]*\s*\|/);
    if (!m) continue;
    const id = norm(m[1]);
    const c = cells(line);
    const ph = clean(c[1] || "").replace(/^phase\s*/, "");
    const status = clean(c[2] || "").split(/\s+/)[0] || "";
    if (rows.has(id)) errors.push(`${id} appears twice in the traceability table`);
    rows.set(id, { phase: ph, status });
    if (!STATUSES.includes(status)) errors.push(`${id} has unknown status "${c[2] || ""}" (use ${STATUSES.join(", ")})`);
    if (!ph) errors.push(`${id} has no phase in the traceability table`);
    else if (!phases.map((p) => p.toLowerCase()).includes(ph)) errors.push(`${id} points to Phase ${ph}, which does not exist`);
    const own = owner.get(id);
    if (ph && own && own.length === 1 && own[0].toLowerCase() !== ph)
      errors.push(`${id}: traceability says Phase ${ph}, but "Covers:" puts it in Phase ${own[0]}`);
    if (!specSet.has(id)) errors.push(`${id} is in the traceability table but not in ${specPath}`);
  }
  for (const id of specSet) if (!rows.has(id)) errors.push(`${id} is missing from the traceability table`);
}

// 4. Report: blocked and partial first.
const by = (s) => [...rows].filter(([id, r]) => specSet.has(id) && r.status === s).map(([id]) => id);
const total = specSet.size;
const done = by("done");
for (const s of ["blocked", "partial"]) if (by(s).length) console.log(`${s.toUpperCase()}: ${by(s).join(", ")}`);
console.log(`Progress: ${done.length}/${total} requirements done (${total ? Math.round((done.length / total) * 100) : 0}%)`);
for (const s of ["doing", "todo"]) if (by(s).length) console.log(`${s}: ${by(s).join(", ")}`);
if (errors.length) {
  console.log(`\nTRACE CHECK FAILED (${errors.length}):`);
  for (const e of errors) console.log(`- ${e}`);
  process.exit(1);
}
console.log("TRACE CHECK PASSED");

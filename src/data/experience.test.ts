import { test } from "node:test";
import assert from "node:assert/strict";
import { jobs, education, volunteer, skills, languages, workJobs, resumeJobs, type Job } from "./experience.ts";

const job = (company: string, extra: Partial<Job> = {}): Job => ({
  company,
  role: "r",
  dates: "d",
  location: "l",
  work: [],
  resume: [],
  ...extra,
});

test("workJobs includes jobs with onWork omitted and excludes onWork:false", () => {
  const list = [job("a"), job("b", { onWork: false }), job("c", { onWork: true })];
  assert.deepEqual(workJobs(list).map((j) => j.company), ["a", "c"]);
});

test("resumeJobs includes only onResume:true, preserving order", () => {
  const list = [
    job("a", { onResume: true }),
    job("b"),
    job("c", { onResume: false }),
    job("d", { onResume: true }),
  ];
  assert.deepEqual(resumeJobs(list).map((j) => j.company), ["a", "d"]);
});

test("resumeJobs keeps a job with an empty resume list", () => {
  const list = [job("a", { onResume: true, resume: [] })];
  assert.equal(resumeJobs(list).length, 1);
});

test("real data: resume shows handshake + rivian, work shows all five", () => {
  assert.deepEqual(resumeJobs().map((j) => j.company), ["handshake", "rivian"]);
  assert.equal(workJobs().length, 5);
  assert.ok(education.length >= 1);
  for (const j of resumeJobs()) assert.ok(j.resume.length > 0, `${j.company} has resume bullets`);
});

test("real data: volunteer entries exist with bullets and unique keys", () => {
  assert.equal(volunteer.length, 3);
  for (const v of volunteer) assert.ok(v.work.length > 0, `${v.org} ${v.role} has bullets`);
  const keys = volunteer.map((v) => `${v.org}-${v.role}`);
  assert.equal(new Set(keys).size, keys.length);
});

test("real data: skills groups and languages are non-empty", () => {
  assert.ok(skills.length > 0);
  for (const s of skills) assert.ok(s.items.length > 0, `${s.group} has items`);
  assert.deepEqual(languages.map((l) => l.name), ["english", "chinese"]);
});

test("no phone number anywhere in data", () => {
  assert.doesNotMatch(JSON.stringify({ jobs, education, volunteer, skills, languages }), /\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}/);
});

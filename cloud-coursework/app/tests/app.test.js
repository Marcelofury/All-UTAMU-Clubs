import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  STORAGE_KEY,
  VALID_FILTERS,
  normalizeTitle,
  createTask,
  filterTasks,
  toggleTask,
  deleteTask,
  summarizeTasks,
  loadTasks,
  saveTasks,
} from "../app.js";

const html = readFileSync(fileURLToPath(new URL("../index.html", import.meta.url)), "utf8");
const BADGE = "Version: v1.0.1 | Build: #100";

function sectionBetween(tag) {
  return html.match(new RegExp(`<${tag}\\b[\\s\\S]*?<\\/${tag}>`))?.[0] ?? "";
}

class MemoryStorage {
  constructor() {
    this.values = new Map();
  }
  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }
  setItem(key, value) {
    this.values.set(key, String(value));
  }
}

test("index.html contains the three interactive sections", () => {
  for (const id of ["dashboard", "task-manager", "system-info"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const name of ["dashboard", "task-manager", "system-info"]) {
    assert.match(html, new RegExp(`data-nav="${name}"`));
  }
});

test("version badge is present in both header and footer", () => {
  assert.ok(sectionBetween("header").includes(BADGE), "header badge missing");
  assert.ok(sectionBetween("footer").includes(BADGE), "footer badge missing");
  const badgePattern = new RegExp(BADGE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
  assert.ok((html.match(badgePattern) ?? []).length >= 2);
});

test("task manager markup exposes form, filters and list", () => {
  for (const id of ["task-form", "task-input", "task-list", "empty-state"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  for (const filter of VALID_FILTERS) {
    assert.match(html, new RegExp(`data-filter="${filter}"`));
  }
  assert.match(html, /<script type="module" src="app\.js"><\/script>/);
});

test("normalizeTitle trims and collapses whitespace", () => {
  assert.equal(normalizeTitle("  Write   report  "), "Write report");
  assert.equal(normalizeTitle(null), "");
});

test("createTask builds a valid task and rejects empty titles", () => {
  const task = createTask("  Deploy to S3  ", "task-1");
  assert.equal(task.id, "task-1");
  assert.equal(task.title, "Deploy to S3");
  assert.equal(task.completed, false);
  assert.ok(Number.isNaN(Date.parse(task.createdAt)) === false);
  assert.throws(() => createTask("   "), TypeError);
});

test("filterTasks supports all, active and completed", () => {
  const tasks = [createTask("one", "a"), { ...createTask("two", "b"), completed: true }];
  assert.deepEqual(filterTasks(tasks, "all").map((task) => task.id), ["a", "b"]);
  assert.deepEqual(filterTasks(tasks, "active").map((task) => task.id), ["a"]);
  assert.deepEqual(filterTasks(tasks, "completed").map((task) => task.id), ["b"]);
  assert.deepEqual(filterTasks(tasks, "unknown"), tasks);
});

test("toggleTask flips only the matching task", () => {
  const tasks = [createTask("one", "a"), createTask("two", "b")];
  const result = toggleTask(tasks, "a");
  assert.equal(result[0].completed, true);
  assert.equal(result[1].completed, false);
  assert.equal(tasks[0].completed, false);
});

test("deleteTask removes only the matching task", () => {
  const tasks = [createTask("one", "a"), createTask("two", "b")];
  assert.deepEqual(deleteTask(tasks, "a").map((task) => task.id), ["b"]);
});

test("summarizeTasks computes live dashboard counters", () => {
  const tasks = [
    createTask("one", "a"),
    { ...createTask("two", "b"), completed: true },
    { ...createTask("three", "c"), completed: true },
  ];
  assert.deepEqual(summarizeTasks(tasks), { total: 3, active: 1, completed: 2, percent: 67 });
  assert.deepEqual(summarizeTasks([]), { total: 0, active: 0, completed: 0, percent: 0 });
});

test("loadTasks and saveTasks round-trip through storage", () => {
  const storage = new MemoryStorage();
  assert.deepEqual(loadTasks(storage), []);
  const tasks = [createTask("persisted", "a")];
  saveTasks(storage, tasks);
  assert.deepEqual(loadTasks(storage), tasks);
  assert.ok(storage.getItem(STORAGE_KEY));
});

test("loadTasks ignores corrupt or invalid stored data", () => {
  const storage = new MemoryStorage();
  storage.setItem(STORAGE_KEY, "{not json");
  assert.deepEqual(loadTasks(storage), []);
  storage.setItem(STORAGE_KEY, JSON.stringify([{ id: 1 }, { title: "bad" }]));
  assert.deepEqual(loadTasks(storage), []);
});

export const STORAGE_KEY = "cloud-devops-tracker.tasks.v1";
export const VALID_FILTERS = ["all", "active", "completed"];

export function normalizeTitle(value) {
  return String(value ?? "").trim().replace(/\s+/g, " ");
}

export function createTask(title, id) {
  const cleanTitle = normalizeTitle(title);
  if (!cleanTitle) {
    throw new TypeError("Task title must not be empty");
  }
  return {
    id: String(id ?? `task-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`),
    title: cleanTitle,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function filterTasks(tasks, filter = "all") {
  const items = Array.isArray(tasks) ? tasks : [];
  if (filter === "active") return items.filter((task) => !task.completed);
  if (filter === "completed") return items.filter((task) => task.completed);
  return items.slice();
}

export function toggleTask(tasks, id) {
  return (Array.isArray(tasks) ? tasks : []).map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

export function deleteTask(tasks, id) {
  return (Array.isArray(tasks) ? tasks : []).filter((task) => task.id !== id);
}

export function summarizeTasks(tasks) {
  const items = Array.isArray(tasks) ? tasks : [];
  const total = items.length;
  const completed = items.filter((task) => task.completed).length;
  const active = total - completed;
  return {
    total,
    active,
    completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
  };
}

function isTask(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.completed === "boolean"
  );
}

export function loadTasks(storage) {
  try {
    const raw = storage?.getItem?.(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isTask) : [];
  } catch {
    return [];
  }
}

export function saveTasks(storage, tasks) {
  const items = Array.isArray(tasks) ? tasks.filter(isTask) : [];
  storage?.setItem?.(STORAGE_KEY, JSON.stringify(items));
  return items;
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = String(value);
}

function setStatus(summary) {
  const label = document.getElementById("status-label");
  const copy = document.getElementById("status-summary");
  if (summary.total === 0) {
    if (label) label.textContent = "Ready";
    if (copy) copy.textContent = "No tasks yet. Add your first task in the Task Manager.";
    return;
  }
  if (label) label.textContent = summary.completed === summary.total ? "All caught up" : "In progress";
  if (copy) {
    copy.textContent = `${summary.completed} of ${summary.total} tasks complete — ${summary.active} still active.`;
  }
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.className = task.completed ? "task-item is-complete" : "task-item";

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "task-toggle";
  toggle.dataset.action = "toggle";
  toggle.dataset.id = task.id;
  toggle.setAttribute("aria-pressed", String(task.completed));
  toggle.setAttribute("aria-label", task.completed ? `Mark "${task.title}" as active` : `Complete "${task.title}"`);
  toggle.textContent = task.completed ? "✓" : "○";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = task.title;

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "task-delete";
  remove.dataset.action = "delete";
  remove.dataset.id = task.id;
  remove.setAttribute("aria-label", `Delete "${task.title}"`);
  remove.textContent = "Delete";

  item.append(toggle, title, remove);
  return item;
}

function initApp() {
  const storage = globalThis.localStorage;
  const list = document.getElementById("task-list");
  const emptyState = document.getElementById("empty-state");
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const views = Array.from(document.querySelectorAll(".view"));
  let tasks = loadTasks(storage);
  let filter = "all";

  function render() {
    const summary = summarizeTasks(tasks);
    setText("stat-total", summary.total);
    setText("stat-active", summary.active);
    setText("stat-completed", summary.completed);
    setText("stat-percent", `${summary.percent}%`);

    const bar = document.getElementById("progress-bar");
    bar?.setAttribute("aria-valuenow", String(summary.percent));
    const fill = document.getElementById("progress-fill");
    if (fill) fill.style.width = `${summary.percent}%`;
    setStatus(summary);

    const visible = filterTasks(tasks, filter);
    if (list) list.replaceChildren(...visible.map(createTaskElement));
    if (emptyState) emptyState.hidden = visible.length > 0;
    saveTasks(storage, tasks);
  }

  function showSection(name) {
    const target = views.some((view) => view.id === name) ? name : "dashboard";
    views.forEach((view) => {
      view.hidden = view.id !== target;
    });
    navLinks.forEach((link) => {
      const active = link.dataset.nav === target;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = normalizeTitle(input?.value);
    if (!title) return;
    tasks = [...tasks, createTask(title)];
    if (input) input.value = "";
    render();
  });

  list?.addEventListener("click", (event) => {
    const button = event.target instanceof Element ? event.target.closest("button[data-action]") : null;
    if (!button) return;
    const { action, id } = button.dataset;
    if (action === "toggle") tasks = toggleTask(tasks, id);
    if (action === "delete") tasks = deleteTask(tasks, id);
    render();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filter = VALID_FILTERS.includes(button.dataset.filter) ? button.dataset.filter : "all";
      filterButtons.forEach((candidate) => {
        const active = candidate === button;
        candidate.classList.toggle("is-active", active);
        candidate.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => showSection(link.dataset.nav));
  });
  window.addEventListener("hashchange", () => showSection(window.location.hash.replace("#", "")));

  showSection(window.location.hash.replace("#", "") || "dashboard");
  render();
}

if (typeof document !== "undefined" && typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp, { once: true });
  } else {
    initApp();
  }
}

// ─────────────────────────────────────────────
//  TaskFlow - Task Manager
//  index.js  →  Main server file
// ─────────────────────────────────────────────

const express = require("express");
const fs      = require("fs");
const path    = require("path");

const app  = express();
const PORT = 3000;

// Path to JSON file where tasks are stored
const DATA_FILE = path.join(__dirname, "data", "tasks.json");

// ── Middleware Setup ──────────────────────────
app.set("view engine", "ejs");                              // Use EJS templates
app.set("views", path.join(__dirname, "views"));            // Views folder
app.use(express.static(path.join(__dirname, "public")));    // Serve CSS & JS
app.use(express.urlencoded({ extended: true }));            // Parse form data

// ── Helper: Read tasks from JSON file ─────────
function readTasks() {
  // If file doesn't exist, create it with empty array
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

// ── Helper: Write tasks to JSON file ──────────
function writeTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// ── Helper: Generate unique ID ─────────────────
function makeId() {
  return Date.now().toString();
}

// ═══════════════════════════════════════════════
//  ROUTES
// ═══════════════════════════════════════════════

// GET /  →  Home page - show all tasks
app.get("/", (req, res) => {
  const tasks  = readTasks();
  const filter = req.query.filter || "all";   // all | pending | completed

  // Filter tasks based on query param
  let shown = tasks;
  if (filter === "pending")   shown = tasks.filter(t => !t.completed);
  if (filter === "completed") shown = tasks.filter(t =>  t.completed);

  res.render("index", {
    tasks:     shown,
    filter:    filter,
    total:     tasks.length,
    pending:   tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t =>  t.completed).length,
  });
});

// POST /add  →  Add a new task
app.post("/add", (req, res) => {
  const { title, description, priority } = req.body;

  // Don't add if title is empty
  if (!title || title.trim() === "") return res.redirect("/");

  const tasks = readTasks();

  const newTask = {
    id:          makeId(),
    title:       title.trim(),
    description: description ? description.trim() : "",
    priority:    priority || "medium",   // low | medium | high
    completed:   false,
    createdAt:   new Date().toLocaleDateString("en-IN"),
  };

  tasks.push(newTask);
  writeTasks(tasks);
  res.redirect("/");
});

// POST /toggle/:id  →  Mark task complete or incomplete
app.post("/toggle/:id", (req, res) => {
  const tasks = readTasks();
  const task  = tasks.find(t => t.id === req.params.id);

  if (task) {
    task.completed = !task.completed;  // flip true↔false
    writeTasks(tasks);
  }

  res.redirect("/");
});

// GET /edit/:id  →  Show edit form for a task
app.get("/edit/:id", (req, res) => {
  const tasks = readTasks();
  const task  = tasks.find(t => t.id === req.params.id);

  if (!task) return res.redirect("/");
  res.render("edit", { task });
});

// POST /edit/:id  →  Save the updated task
app.post("/edit/:id", (req, res) => {
  const tasks = readTasks();
  const task  = tasks.find(t => t.id === req.params.id);

  if (task) {
    task.title       = req.body.title.trim();
    task.description = req.body.description.trim();
    task.priority    = req.body.priority;
    writeTasks(tasks);
  }

  res.redirect("/");
});

// POST /delete/:id  →  Delete a task
app.post("/delete/:id", (req, res) => {
  let tasks = readTasks();
  tasks = tasks.filter(t => t.id !== req.params.id);  // remove matching task
  writeTasks(tasks);
  res.redirect("/");
});

// ── Start Server ──────────────────────────────
app.listen(PORT, () => {
  console.log(`Server running → http://localhost:${PORT}`);
});

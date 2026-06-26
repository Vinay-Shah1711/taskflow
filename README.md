# ✅ TaskFlow - Task Manager

A full-stack Task Manager web app built with Node.js, Express, EJS, and JSON file storage.

## 🛠️ Tech Stack
- **Frontend** → HTML, CSS, JavaScript
- **Template Engine** → EJS
- **Backend** → Node.js + Express.js
- **Storage** → JSON file (fs module) — no database needed

## 📁 Folder Structure
taskflow/
├── index.js
├── data/tasks.json
├── views/
│   ├── index.ejs
│   └── edit.ejs
└── public/
    ├── scripts/main.js
    └── stylesheet/style.css

## ▶️ How to Run
# 1. Clone the repo
git clone https://github.com/Vinay-Shah1711/taskflow.git
cd taskflow

# 2. Install dependencies
npm install

# 3. Start server
node index.js

# 4. Open browser
http://localhost:3000

## ✨ Features
- Add tasks with title, description, priority
- Mark tasks complete / incomplete
- Edit existing tasks
- Delete tasks
- Filter by All / Pending / Completed
- Data saved in JSON file (persists on restart)

## 📌 Routes
| Method | Route         | Description       |
|--------|---------------|-------------------|
| GET    | /             | Show all tasks    |
| POST   | /add          | Add new task      |
| POST   | /toggle/:id   | Toggle complete   |
| GET    | /edit/:id     | Show edit form    |
| POST   | /edit/:id     | Save edited task  |
| POST   | /delete/:id   | Delete task       |
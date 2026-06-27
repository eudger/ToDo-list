# ⚙️ How to Run Locally
## To run this application on your local machine, follow these steps:

To run this application on your local machine, follow these steps:

    1. Make sure you have Node.js installed.

    2. Open your terminal and navigate to the project directory.

    3. Install the required dependencies (Express):

    npm install

    4. Start the backend server:

    node server.js

    5. Open your web browser and navigate to:

    http://localhost:3000

## 📝 ToDo List Application

A simple, modern, and responsive web app for managing daily tasks (a to-do list app) that runs directly in your browser. It’s a convenient tool for boosting productivity, designed to help you plan your tasks quickly and efficiently.

## 🚀 Features

* **Add Tasks** — quickly create new task notes via the input button or by pressing the `Enter` key.
* **Interactive Status** — mark tasks as completed by clicking on them (the text will be visually crossed out).
* **Delete Tasks** — permanently remove outdated or completed tasks from the list.
* **Server-Side Data Persistence** — tasks are stored persistently in a `tasks.json` file on the server via a REST API. Data remains secure and will not disappear after a page refresh or server restart.

---

## 🛠️ Tech Stack

| Technology | Role in Project | Key Features / Notes |
| :--- | :--- | :--- |
| **HTML5 & CSS3** | UI & Styling | Semantic markup, smooth transitions, responsive layout (Flexbox). |
| **Vanilla JS** | Frontend Logic | Async/await syntax, DOM manipulation, handling HTTP requests via `Fetch API`. |
| **Node.js & Express** | Backend Server | Creating a RESTful API, handling GET, POST, PUT, and DELETE requests. |
| **File System (`fs`)**| Database | Using the native Node.js module to read and write data to a local JSON file. |

---

## 📂 Project Structure

```text
├── public/             # Frontend (Client-side) static files
│   ├── index.html      # Main application markup and UI structure
│   ├── style.css       # Styling, hover effects, and layout
│   └── app.js          # Client logic, event handling, and Fetch API calls
├── server.js           # Backend server logic and API routes
├── package-lock.json   # Project metadata and dependencies
└── package.json        # Project metadata and dependencies
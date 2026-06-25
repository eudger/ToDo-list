const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const TASKS_FILE = path.join(__dirname, 'tasks.json');

app.use(express.json());
app.use(express.static('public'));

function readTasks() {
    if (!fs.existsSync(TASKS_FILE)) {
        return [];
    }
    const data = fs.readFileSync(TASKS_FILE, 'utf8');
    return data ? JSON.parse(data) : [];
}

function writeTasks(tasks) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

app.get('/api/tasks', (req, res) => {
    const tasks = readTasks();
    res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
    const tasks = readTasks();
    const newTask = req.body;
    tasks.push(newTask);
    writeTasks(tasks);
    res.json({ message: 'Завдання додано', tasks });
});

app.put('/api/tasks/:index', (req, res) => {
    const tasks = readTasks();
    const index = req.params.index;
    
    if (tasks[index]) {
        tasks[index].completed = req.body.completed;
        writeTasks(tasks);
        res.json({ message: 'Статус оновлено', tasks });
    } else {
        res.status(404).json({ message: 'Завдання не знайдено' });
    }
});

app.delete('/api/tasks/:index', (req, res) => {
    const tasks = readTasks();
    const index = req.params.index;
    
    if (tasks[index]) {
        tasks.splice(index, 1);
        writeTasks(tasks);
        res.json({ message: 'Завдання видалено', tasks });
    } else {
        res.status(404).json({ message: 'Завдання не знайдено' });
    }
});

app.listen(PORT, () => {
    console.log(`Сервер запущено! Відкрийте http://localhost:${PORT} у браузері.`);
});
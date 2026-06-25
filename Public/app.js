const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = [];

async function fetchTasks() {
    try {
        const response = await fetch('/api/tasks');
        tasks = await response.json();
        renderTasks();
    } catch (error) {
        console.error('Помилка при завантаженні завдань:', error);
    }
}

function renderTasks() {
    taskList.innerHTML = ''; 
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        
        if (task.completed) {
            li.classList.add('completed');
        }

        li.innerHTML = `
            <span onclick="toggleTask(${index})">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Видалити</button>
        `;
        
        taskList.appendChild(li);
    });
}

async function addTask() {
    const text = taskInput.value.trim();
    
    if (text !== '') {
        const newTask = { text: text, completed: false };
        
        await fetch('/api/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });
        
        taskInput.value = '';
        fetchTasks();
    }
}

// Зміна статусу через сервер
window.toggleTask = async function(index) {
    const updatedStatus = !tasks[index].completed;
    
    await fetch(`/api/tasks/${index}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: updatedStatus })
    });
    
    fetchTasks();
}

// Видалення завдання через сервер
window.deleteTask = async function(index) {
    await fetch(`/api/tasks/${index}`, {
        method: 'DELETE'
    });
    
    fetchTasks(); 
}


addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

fetchTasks();
// Objekti
class Task {
    constructor(id, text, completed = false) {
        this.id = id;
        this.text = text;
        this.completed = completed;
    }
}

// Enkapsulacija i logila
class TodoApp {
    constructor() {
        // Load data from LocalStorage on startup (Persistence)
        const savedData = localStorage.getItem('my_todo_tasks');
        this.tasks = savedData ? JSON.parse(savedData) : [];
        this.render();
    }

    // Sačuvaj LocalStorage
    save() {
        localStorage.setItem('my_todo_tasks', JSON.stringify(this.tasks));
    }

    // Dodaj novi zadatak
    addTask(text) {
        if (!text.trim()) return;
        const newTask = new Task(Date.now(), text);
        this.tasks.push(newTask);
        this.save();
        this.render();
    }

    // Ažuriraj tekst
    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            const newText = prompt("Update task:", task.text);
            if (newText !== null && newText.trim() !== "") {
                task.text = newText;
                this.save();
                this.render();
            }
        }
    }

    // Ažuriraj status
    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.save();
            this.render();
        }
    }

    // Ukloni
    deleteTask(id) {
        if (confirm("Are you sure you want to delete this task?")) {
            this.tasks = this.tasks.filter(t => t.id !== id);
            this.save();
            this.render();
        }
    }

    // Renderuj (pročitaj)
    render() {
        const listElement = document.getElementById('taskList');
        if (!listElement) return;

        listElement.innerHTML = this.tasks.map(task => `
            <li>
                <span class="task-text ${task.completed ? 'completed' : ''}" 
                      onclick="app.toggleTask(${task.id})">
                    ${task.text}
                </span>
                <div class="actions">
                    <button class="btn-edit" onclick="app.editTask(${task.id})">Edit</button>
                    <button class="btn-delete" onclick="app.deleteTask(${task.id})">Delete</button>
                </div>
            </li>
        `).join('');
    }
}

const app = new TodoApp();

// Event Listeners
document.getElementById('addBtn').onclick = () => {
    const input = document.getElementById('taskInput');
    app.addTask(input.value);
    input.value = '';
};

document.getElementById('taskInput').onkeypress = (e) => {
    if (e.key === 'Enter') {
        document.getElementById('addBtn').click();
    }
};

/* 
============================================================
   SQL Logika
============================================================

CREATE DATABASE Todo_db;
USE Todo_db;

-- Skladištenje zadataka
CREATE TABLE tasks (
    id INT PRIMARY KEY AUTO_INCREMENT,
    task_text VARCHAR(255) NOT NULL,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- CRUD Operacije (Create, Read, Update, Delete):
-- INSERT INTO tasks (tekst zadatka) VALUES ('Kupi mleko');
-- SELECT * FROM tasks ORDER BY created_at DESC;
-- UPDATE tasks SET task_text = 'Kupi čokoladno mleko' WHERE id = 123;
-- UPDATE tasks SET is_completed = NOT is_completed WHERE id = 123;
-- DELETE FROM tasks WHERE id = 123;
*/
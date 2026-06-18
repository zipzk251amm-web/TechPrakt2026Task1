import './style.css'

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Будь ласка, введіть текст завдання.');
        return;
    }

    const li = document.createElement('li');
    li.textContent = taskText;

    // ✅ ОБРОБНИК ДЛЯ ВИКРЕСЛЮВАННЯ (клік на завдання)
    li.addEventListener('click', function() {
        this.classList.toggle('completed');
        console.log('Завдання викреслено:', this.textContent);
    });

    // Кнопка "Видалити"
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Видалити';
    deleteBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        taskList.removeChild(li);
        console.log('Завдання видалено:', li.textContent);
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});
import * as model from './modle.js';
import view from './view.js';

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('add');
const taskList = document.getElementById('taskList');
const taskUl = document.getElementById('taskList');
const filterSelect = document.getElementById('filter');
let draggedItem = null;

addTaskBtn.addEventListener('click', model.addTask);
console.log(model.tasks);
window.addEventListener('load', () => {
    model.tasks.forEach(task => {
        view._compltedTasks(true, task);
    })
});

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        model.addTask();
    }
});


filterSelect.addEventListener('change', model.fields);




taskUl.addEventListener('dragover', (e) => {
    e.preventDefault();
});

taskUl.addEventListener('drop', (e) => {
    e.preventDefault();
    if (draggedItem) {
        taskUl.appendChild(draggedItem);
    }
});


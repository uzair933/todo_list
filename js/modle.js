import view from './view.js';

const filterSelect = document.getElementById('filter');
const taskInput = document.getElementById('taskInput');
const category = document.getElementById('category');
const taskList = document.getElementById('taskList');


export let tasks = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];

export function addTask() {
    const taskText = taskInput.value.trim();
    const taskCategory = category.value;
    if (taskText !== '') {
        tasks.push({ text: taskText, category: taskCategory, completed: false });
        console.log(tasks);
        loadUI(taskText, taskCategory);
        taskInput.value = '';
        view._localStorageUpdate();
    }
}
console.log(tasks);

export function loadUI(value, category) {

    const li = document.createElement('li');
    const data = document.createElement('span');
    const taskCategory = document.createElement('span');
    const noted = document.createElement('span');
    const span = document.createElement('span');
    const DoneBtn = document.createElement('button');
    const deleteBtn = document.createElement('button');

    data.innerText = value;
    taskCategory.innerText = ` (${category})`;
    taskCategory.style.fontSize = 'smaller';
    noted.setAttribute('data-text', value);
    span.className = 'actions';
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerText = '❌';
    DoneBtn.innerText = '✔️';

    noted.appendChild(data);
    noted.appendChild(taskCategory);
    li.appendChild(noted);
    span.appendChild(DoneBtn);
    span.appendChild(deleteBtn);
    li.appendChild(span);
    taskList.appendChild(li);

    deleteBtn.addEventListener('click', () => {
        const index = tasks.findIndex(task => task.text === value && task.category === category);
        if (index !== -1) {
            tasks.splice(index, 1);
            view._localStorageUpdate();
            li.remove();
        }
    });
    DoneBtn.addEventListener('click', () => {
        let li = DoneBtn.parentElement.parentElement;
        if (data.style.textDecoration === 'line-through' && li.style.opacity === '0.6') return;

        tasks.forEach(task => {
            if (task.text === value && task.category === category) {
                task.completed = true;
                li.style.opacity = '0.6';
                data.style.textDecoration = 'line-through';
                view._localStorageUpdate();
            }
        });
    });
    enableDrag(li);

}

export function fields() {
    view._cleardata(taskList);
    const selectedCategory = filterSelect.value;

    if (selectedCategory === 'All') {
       tasks.forEach(task => {
            view._compltedTasks(true, task);
        })
    }
    else if (selectedCategory === 'Completed') {
        view._cleardata(taskList);

        tasks.forEach(task => {
            if (task.completed) {
                view._compltedTasks(true, task);
            }
        });
    } else if (selectedCategory === 'Panding') {
        view._cleardata(taskList);
        tasks.forEach(task => {
            if (!task.completed) {
                loadUI(task.text, task.category);
            }
        });
    }
}

export function enableDrag(li) {
    li.setAttribute('draggable', 'true');

    li.addEventListener('dragstart', () => {
        draggedItem = li;
    });

    li.addEventListener('dragend', () => {
        draggedItem = null;
    });
}

// addTaskBtn.addEventListener('click', addTask);
// window.addEventListener('load', () => {
//     tasks.forEach(task => {
//         loadUI(task.text, task.category);
//         if (task.completed) {
//             const li = document.querySelector(`li span[data-text="${task.text}"]`);
//             console.log(li);
//             if (li) {
//                 console.log('found');
//                 li.style.textDecoration = 'line-through';
//                 li.parentElement.style.opacity = '0.6';
//             }
//         }
//     });

// });
// taskInput.addEventListener('keypress', (e) => {
//     if (e.key === 'Enter') {
//         addTask();
//     }
// });

// const filterSelect = document.getElementById('filter');
// filterSelect.addEventListener('change', () => {
//     taskList.innerHTML = '';
//     const selectedCategory = filterSelect.value;
//     if (selectedCategory === 'All') {
//         tasks.forEach(task => {
//             loadUI(task.text, task.category);
//             if (task.completed) {
//                 const li = document.querySelector(`li span[data-text="${task.text}"]`);
//                 console.log(li);
//                 if (li) {
//                     console.log('found');
//                     li.style.textDecoration = 'line-through';
//                     li.parentElement.style.opacity = '0.6';
//                 }
//             }
//         });

//     }
//     else if (selectedCategory === 'Completed') {
//         taskList.innerHTML = '';
//         tasks.forEach(task => {
//             if (task.completed) {
//                 loadUI(task.text, task.category);
//                 const li = document.querySelector(`li span[data-text="${task.text}"]`);
//                 console.log(li);
//                 if (li) {
//                     console.log('found');
//                     li.style.textDecoration = 'line-through';
//                     li.parentElement.style.opacity = '0.6';
//                 }
//             }
//         });
//     } else if (selectedCategory === 'Panding') {
//         taskList.innerHTML = '';
//         tasks.forEach(task => {
//             if (!task.completed) {
//                 loadUI(task.text, task.category);
//             }
//         });
//     }
// });
// let draggedItem = null;

// function enableDrag(li) {
//     li.setAttribute('draggable', 'true');

//     li.addEventListener('dragstart', () => {
//         draggedItem = li;
//     });

//     li.addEventListener('dragend', () => {
//         draggedItem = null;
//     });
// }

// const taskUl = document.getElementById('taskList');

// taskUl.addEventListener('dragover', (e) => {
//     e.preventDefault();
// });

// taskUl.addEventListener('drop', (e) => {
//     e.preventDefault();
//     if (draggedItem) {
//         taskUl.appendChild(draggedItem);
//     }
// });


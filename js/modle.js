
const tasklist = document.getElementById('taskList');
const button = document.getElementById('add');
const input = document.getElementById('taskInput');


let arr = localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];

function updateLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(arr));
}

function add() {
    let name = input.value;
    if (!name) return;

    arr.push(name);
    updateLocalStorage();
    input.value = '';
    tasklist.innerHTML = '';
    setHtml();
}
function deleteTask(index) {
    arr.splice(index, 1);
    tasklist.innerHTML = '';
    updateLocalStorage();
    setHtml();

}
function setHtml() {
    arr.map((item) => {
        const index = arr.indexOf(item);
        tasklist.innerHTML += `
    <li>
    <span>${item}</span>
    <button onclick="deleteTask(${index})">X</button>
    </li>
    <br/>`;
    });
}

window.addEventListener('load', setHtml);
button.addEventListener('click', add);

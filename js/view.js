import *as model from './modle.js';

class View {

    _compltedTasks(i = false, task) {

        if (i) { model.loadUI(task.text, task.category); }
        if (task.completed) {
            const li = document.querySelector(`li span[data-text="${task.text}"]`);
            if (li) {
                li.style.textDecoration = 'line-through';
                li.parentElement.style.opacity = '0.6';
            }
        }
    }
    _cleardata(taskList) {
        taskList.innerHTML = '';
    }
    _localStorageUpdate() {
        localStorage.setItem('tasks', JSON.stringify(model.tasks));
    }

}
export default new View();
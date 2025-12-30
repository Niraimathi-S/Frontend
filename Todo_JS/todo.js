
(function () {
    let taskInput = document.getElementById('new-task');
    let tasks = [];

    function Task(name, description, isCompleted) {
        this.name = name;
        this.description = description;
        this.isCompleted = isCompleted;
    }

    function addTask(taskValue) {
        let newTask = new Task(taskValue, '', false);
        tasks.push(newTask);
        appendTaskToDOM(newTask, tasks.length - 1);
    }

    function init() {
        taskInput.addEventListener("keyup", function (event) {
            if (event.key === 'Enter') {
                if (taskInput.value.length > 0) {
                    addTask(taskInput.value);
                }
                taskInput.value = "";
            }
        });
    }

    function appendTaskToDOM(task, index) {
        const template = document.getElementById('task-template');
        const clone = template.content.cloneNode(true);
        const checkbox = clone.querySelector('.task-checkbox');
        const title = clone.querySelector('.task-title');
        const deleteBtn = clone.querySelector('.delete-task');
        checkbox.checked = task.isCompleted;
        if (task.isCompleted) {
            title.classList.add('completed');
        }
        title.textContent = task.name;
        title.addEventListener('keydown', function (e) {
            if (e.key === 'Enter') {
                const newValue = title.textContent.trim();
                if (newValue.length > 0) {
                    task.name = newValue;
                    title.blur();
                } else {
                    title.textContent = task.name;
                }
            }
        });
        checkbox.addEventListener('change', function () {
            if (checkbox.checked) {
                task.isCompleted = true;
                title.classList.add('completed');
            } else {
                task.isCompleted = false;
                title.classList.remove('completed');
            }
        });
        deleteBtn.addEventListener('click', function () {
            removeTask(index);
        });
        document.getElementById('task-list').appendChild(clone);
    }

    function removeTask(index) {
        tasks.splice(index, 1);
        renderAllTasks();
    }

    function renderAllTasks() {
        const list = document.getElementById('task-list');
        Array.from(list.children).forEach(child => {
            if (child.tagName === 'LI') {
                list.removeChild(child);
            }
        });
        tasks.forEach((task, idx) => {
            appendTaskToDOM(task, idx);
        });
    }

    init();
})();
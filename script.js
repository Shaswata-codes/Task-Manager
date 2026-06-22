document.addEventListener('DOMContentLoaded', () => {
  const todoForm = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const todoList = document.getElementById('todo-list');
  const errorMessage = document.getElementById('error-message');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  renderTasks();

  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === '') {
      showError('Please enter a task title.');
      return;
    }

    hideError();

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    todoForm.reset();
    todoInput.focus();
  });

  function renderTasks() {
    todoList.innerHTML = '';

    tasks.forEach(task => {
      const li = document.createElement('li');
      li.className = `todo-item ${task.completed ? 'completed' : ''}`;

      const todoContent = document.createElement('div');
      todoContent.className = 'todo-content';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'todo-checkbox';
      checkbox.checked = task.completed;

      checkbox.addEventListener('change', () => {
        toggleComplete(task.id);
      });

      const textSpan = document.createElement('span');
      textSpan.className = 'todo-text';
      textSpan.textContent = task.text;

      todoContent.addEventListener('click', (e) => {
        if (e.target !== checkbox) {
          checkbox.checked = !checkbox.checked;
          toggleComplete(task.id);
        }
      });

      todoContent.appendChild(checkbox);
      todoContent.appendChild(textSpan);

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = '&times;';
      deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);

      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTask(task.id);
      });

      li.appendChild(todoContent);
      li.appendChild(deleteBtn);
      todoList.appendChild(li);
    });
  }

  function toggleComplete(id) {
    tasks = tasks.map(task => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed
        };
      }

      return task;
    });

    saveTasks();
    renderTasks();
  }

  function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  }

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function showError(msg) {
    errorMessage.textContent = msg;
    errorMessage.style.display = 'block';
  }

  function hideError() {
    errorMessage.textContent = '';
    errorMessage.style.display = 'none';
  }
});
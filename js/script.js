document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const todoInput = document.getElementById('todo-input');
  const dateInput = document.getElementById('date-input');
  const todoList = document.getElementById('todo-list');
  const searchInput = document.getElementById('search-input');

  let todos = [];

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
      alert('Please fill in both fields.');
      return;
    }

    const todo = {
      id: Date.now(),
      task,
      date,
    };

    todos.push(todo);
    renderTodos(todos);
    form.reset();
  });

  function renderTodos(list) {
    todoList.innerHTML = '';

    list.forEach(todo => {
      const li = document.createElement('li');

      const taskInfo = document.createElement('div');
      taskInfo.className = 'task-info';
      taskInfo.innerHTML = `<strong>${todo.task}</strong><small>${todo.date}</small>`;

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.textContent = 'Delete';
      deleteBtn.onclick = () => {
        todos = todos.filter(t => t.id !== todo.id);
        renderTodos(todos);
      };

      li.appendChild(taskInfo);
      li.appendChild(deleteBtn);
      todoList.appendChild(li);
    });
  }

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const filtered = todos.filter(todo =>
      todo.task.toLowerCase().includes(query) || todo.date.includes(query)
    );
    renderTodos(filtered);
  });
});

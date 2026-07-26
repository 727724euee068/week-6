const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Load saved tasks on page startup
document.addEventListener('DOMContentLoaded', loadTodos);

// Add task event listeners
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTodo();
});

function addTodo() {
  const text = todoInput.value.trim();
  if (text === '') return;

  const todo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  createTaskElement(todo);
  saveTodoToStorage(todo);
  todoInput.value = '';
}

function createTaskElement(todo) {
  const li = document.createElement('li');
  li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
  li.dataset.id = todo.id;

  const span = document.createElement('span');
  span.textContent = todo.text;
  span.addEventListener('click', () => toggleTodo(todo.id, li));

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.addEventListener('click', () => deleteTodo(todo.id, li));

  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

function toggleTodo(id, li) {
  const todos = getTodosFromStorage();
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    li.classList.toggle('completed');
    localStorage.setItem('todos', JSON.stringify(todos));
  }
}

function deleteTodo(id, li) {
  let todos = getTodosFromStorage();
  todos = todos.filter(t => t.id !== id);
  localStorage.setItem('todos', JSON.stringify(todos));
  li.remove();
}

function saveTodoToStorage(todo) {
  const todos = getTodosFromStorage();
  todos.push(todo);
  localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodosFromStorage() {
  return JSON.parse(localStorage.getItem('todos')) || [];
}

function loadTodos() {
  const todos = getTodosFromStorage();
  todos.forEach(todo => createTaskElement(todo));
}
// API URL
const API_URL = 'https://jsonplaceholder.typicode.com/todos';
const STORAGE_KEY = 'todos';
const MAX_TODOS = 20;

// Function to fetch todos from API
async function fetchTodosFromAPI() {
    try {
        const response = await fetch(API_URL);
        const allTodos = await response.json();
        
        // Get only first 20 todos
        const first20Todos = allTodos.slice(0, MAX_TODOS);
        
        // Store in Local Storage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(first20Todos));
        
        console.log('Todos fetched and stored:', first20Todos.length);
    } catch (error) {
        console.error('Error fetching todos:', error);
    }
}

// Function to get todos from Local Storage
function getTodosFromStorage() {
    const storedTodos = localStorage.getItem(STORAGE_KEY);
    return storedTodos ? JSON.parse(storedTodos) : [];
}

// Function to render todos on UI
function renderTodos() {
    const todoList = document.getElementById('todoList');
    const todos = getTodosFromStorage();
    
    // Clear the list
    todoList.innerHTML = '';
    
    // Check if todos exist
    if (todos.length === 0) {
        todoList.innerHTML = '<div class="no-todos">No Todos Available</div>';
        return;
    }
    
    // Render each todo
    todos.forEach((todo, index) => {
        const todoItem = document.createElement('div');
        todoItem.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        todoItem.innerHTML = `
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''} 
                   onchange="toggleTodoStatus(${index})">
            <span class="todo-title">${todo.title}</span>
            <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
        `;
        
        todoList.appendChild(todoItem);
    });
}

// Function to delete a todo
function deleteTodo(index) {
    let todos = getTodosFromStorage();
    todos.splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    renderTodos();
}

// Function to toggle todo completion status
function toggleTodoStatus(index) {
    let todos = getTodosFromStorage();
    todos[index].completed = !todos[index].completed;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    renderTodos();
}

// Function to add a new todo
function addNewTodo() {
    const input = document.getElementById('todoInput');
    const title = input.value.trim();
    
    if (title === '') {
        alert('Please enter a todo title');
        return;
    }
    
    let todos = getTodosFromStorage();
    const newTodo = {
        id: Date.now(),
        title: title,
        completed: false
    };
    
    todos.push(newTodo);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    input.value = '';
    renderTodos();
}

// Event listener for Add button
document.getElementById('addBtn').addEventListener('click', addNewTodo);

// Event listener for Enter key
document.getElementById('todoInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addNewTodo();
    }
});

// Initialize app on page load
window.addEventListener('DOMContentLoaded', () => {
    fetchTodosFromAPI();
    // Wait a bit for API to fetch, then render
    setTimeout(() => {
        renderTodos();
    }, 500);
});

const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

function createTaskItem(text) {
  const item = document.createElement('li');
  item.className = 'task-item';

  const left = document.createElement('div');
  left.className = 'task-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';

  const taskText = document.createElement('p');
  taskText.className = 'task-text';
  taskText.textContent = text;

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const editButton = document.createElement('button');
  editButton.className = 'edit';
  editButton.textContent = 'Edit';

  const deleteButton = document.createElement('button');
  deleteButton.className = 'delete';
  deleteButton.textContent = 'Delete';

  checkbox.addEventListener('change', () => {
    item.classList.toggle('completed', checkbox.checked);
  });

  editButton.addEventListener('click', () => {
    const newText = prompt('Update task', taskText.textContent);
    if (newText !== null) {
      const trimmed = newText.trim();
      if (trimmed) {
        taskText.textContent = trimmed;
      }
    }
  });

  deleteButton.addEventListener('click', () => {
    item.remove();
  });

  left.appendChild(checkbox);
  left.appendChild(taskText);
  actions.appendChild(editButton);
  actions.appendChild(deleteButton);

  item.appendChild(left);
  item.appendChild(actions);

  return item;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const taskItem = createTaskItem(text);
  taskList.appendChild(taskItem);
  taskInput.value = '';
  taskInput.focus();
}

addButton.addEventListener('click', addTask);

taskInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') {
    addTask();
  }
});

const addBtn = document.querySelector('#add-btn');
const inputBar = document.querySelector('input');
const clearBtn = document.getElementById('clear-btn');

const container = document.getElementById('container');
const ul = document.createElement('ul');
ul.id = 'task-list';
ul.setAttribute('style', 'max-height: 279px; overflow: scroll');
container.appendChild(ul);

function addTask() {
  let input = document.getElementById('input-box');

  if (input.value === '') {
    ;
  } else {
    clearBtn.classList.remove('hidden');
    const li = document.createElement('li');
    const span = document.createElement('span');
    const removeBtn = document.createElement('button');
    
    li.append(document.createTextNode(`• ${input.value}`))
    removeBtn.append(document.createTextNode('x'));
    span.appendChild(removeBtn);

    li.appendChild(span);
    ul.appendChild(li);

    input.value = '';
    saveData();
  }
}

function saveData() {
  const taskList = document.getElementById('task-list');
  localStorage.setItem('data', taskList.innerHTML);
}

function displayData() {
  const taskList = document.getElementById('task-list');
  if (localStorage.getItem('data') !== "") {
    taskList.innerHTML = localStorage.getItem('data');
    clearBtn.classList.remove('hidden');
  }
}

// event listeners
addBtn.addEventListener('click', addTask);

inputBar.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTask();
  }
});

document.getElementById('task-list').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
  } else if (e.target.tagName === 'BUTTON') {
    e.target.parentNode.parentNode.remove();
    if (!document.querySelector('li')) {
      clearBtn.classList.add('hidden');
    }
  }
  saveData();
});

clearBtn.addEventListener('click', () => {
  document.querySelectorAll('li').forEach(item => item.remove());
  clearBtn.classList.add('hidden');
  saveData();
});

displayData();


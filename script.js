const addBtn = document.querySelector('#add-btn');
const inputBar = document.querySelector('input');
const clearBtn = document.getElementById('clear-btn');

const container = document.getElementById('container');
const ul = document.createElement('ul');
ul.id = 'task-list';
ul.setAttribute('style', 'max-height: 279px; overflow: scroll');
container.appendChild(ul);

//functions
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

function saveStyle() {
  localStorage.setItem('style', document.body.style.getPropertyValue('background'));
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

document.querySelector('h1').addEventListener('click', (e) => {
  if (e.target.tagName === 'H1') {
    if (document.body.style.background !== 'linear-gradient(to right, rgb(28, 37, 57), rgb(46, 66, 85))') {
      document.body.style.background = 'linear-gradient(to right, rgb(28, 37, 57), rgb(46, 66, 85))';
    } else {
      document.body.style.background = 'linear-gradient(to right, rgb(28, 57, 31), rgb(46, 85, 36))';
    }
    saveStyle();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  document.body.style.background = localStorage.getItem('style')
})

// reload saved data on refresh
displayData();


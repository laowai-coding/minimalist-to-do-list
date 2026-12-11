const addBtn = document.querySelector('#add-btn');
const inputBar = document.querySelector('input');
const clearBtn = document.getElementById('clear-btn');

const container = document.getElementById('container');
const ul = document.createElement('ul');
ul.className = 'taskList';
ul.setAttribute('style', 'max-height: 279px; overflow: scroll');
container.appendChild(ul);

function onClick() {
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
  }
}

// event listeners
addBtn.addEventListener('click', onClick);

inputBar.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    onClick();
  }
});

document.querySelector('.taskList').addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
  } else if (e.target.tagName === 'BUTTON') {
    e.target.parentNode.parentNode.remove();
    if (!document.querySelector('li')) {
      clearBtn.classList.add('hidden');
    }
  }
});

clearBtn.addEventListener('click', () => {
  document.querySelectorAll('li').forEach(item => item.remove());
  clearBtn.classList.add('hidden');
});


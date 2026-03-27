const form = document.getElementById('form')
const input = document.getElementById('input')
const todosUL = document.getElementById('todos')

const todos = JSON.parse(localStorage.getItem('todos'))

if (todos) {
    todos.forEach(todo => addTodo(todo))
}

form.addEventListener('submit', (e) => {
    e.preventDefault()
    addTodo()
})

function addTodo(todo) {
    let todoText = input.value

    if (todo) {
        todoText = todo.text
    }

    if (todoText) {
        const todoEl = document.createElement('li')
        todoEl.classList.add('todo-item')

        if (todo && todo.completed) {
            todoEl.classList.add('completed')
        }

        const textSpan = document.createElement('span')
        textSpan.innerText = todoText

        const actionsDiv = document.createElement('div')
        actionsDiv.classList.add('todo-actions')

        const checkBtn = document.createElement('button')
        checkBtn.innerHTML = '<i class="fas fa-check"></i>'
        checkBtn.addEventListener('click', () => {
            todoEl.classList.toggle('completed')
            updateLS()
        })

        const deleteBtn = document.createElement('button')
        deleteBtn.classList.add('delete-btn')
        deleteBtn.innerHTML = '<i class="fas fa-trash"></i>'
        deleteBtn.addEventListener('click', () => {
            // Animate out
            todoEl.style.transform = "translateX(50px)";
            todoEl.style.opacity = "0";
            setTimeout(() => {
                todoEl.remove()
                updateLS()
            }, 200);
        })

        actionsDiv.appendChild(checkBtn)
        actionsDiv.appendChild(deleteBtn)

        todoEl.appendChild(textSpan)
        todoEl.appendChild(actionsDiv)

        todosUL.appendChild(todoEl)

        input.value = ''

        updateLS()
    }
}

function updateLS() {
    const notesEl = document.querySelectorAll('.todo-item')

    const todos = []

    notesEl.forEach(noteEl => {
        todos.push({
            text: noteEl.querySelector('span').innerText,
            completed: noteEl.classList.contains('completed')
        })
    })

    localStorage.setItem('todos', JSON.stringify(todos))
}

import { getState } from '../core/state'
import formatDate from '../utils/formatDate'

const renderTodos = () => {
  const { projects, activeProjectId } = getState()

  const activeProject = projects.find(project => project.id === activeProjectId)

  if (!activeProject) {
    return `
      <main class="content"></main>
    `
  }

  return `
    <main class="content">
      <div class="content-top">
        <h2>${activeProject.name}</h2>
        <button class="add-todo">Add Todo</button>
      </div>

      <div class="todos">
        ${activeProject.todos.map(todo => `
          <div class="todo ${todo.priority} ${todo.completed ? 'completed' : ''}">
            <div class="todo-left">
              <button
                class="toggle-todo"
                data-id="${todo.id}"
              >
                ${todo.completed ? '✓' : '○'}
              </button>

              <div>
                <h3>${todo.title}</h3>
                <p>${todo.description}</p>
                <span>${formatDate(todo.dueDate)}</span>
              </div>
            </div>

            <button
              class="delete-todo"
              data-id="${todo.id}"
            >
              Delete
            </button>
          </div>
        `).join('')}
      </div>
    </main>
  `
}

export default renderTodos
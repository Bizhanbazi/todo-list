import {
  createTodo,
  toggleTodo,
  deleteTodo
} from '../services/todoService'

const initTodoController = () => {
  document.addEventListener('click', e => {
    if (e.target.matches('.add-todo')) {
      const title = `Todo ${Date.now()}`
      createTodo({
        title,
        description: 'Description',
        dueDate: new Date(),
        priority: 'medium'
      })
    }

    if (e.target.matches('.toggle-todo')) {
      toggleTodo(e.target.dataset.id)
    }

    if (e.target.matches('.delete-todo')) {
      deleteTodo(e.target.dataset.id)
    }
  })
}

export default initTodoController
import Todo from '../models/Todo'
import { getState, setState } from '../core/state'

const createTodo = data => {
  const state = getState()

  const updatedProjects = state.projects.map(project => {
    if (project.id !== state.activeProjectId) return project

    return {
      ...project,
      todos: [...project.todos, new Todo(
        data.title,
        data.description,
        data.dueDate,
        data.priority
      )]
    }
  })

  setState({
    ...state,
    projects: updatedProjects
  })
}

const toggleTodo = id => {
  const state = getState()

  const updatedProjects = state.projects.map(project => ({
    ...project,
    todos: project.todos.map(todo => {
      if (todo.id !== id) return todo

      return {
        ...todo,
        completed: !todo.completed
      }
    })
  }))

  setState({
    ...state,
    projects: updatedProjects
  })
}

const deleteTodo = id => {
  const state = getState()

  const updatedProjects = state.projects.map(project => ({
    ...project,
    todos: project.todos.filter(todo => todo.id !== id)
  }))

  setState({
    ...state,
    projects: updatedProjects
  })
}

export {
  createTodo,
  toggleTodo,
  deleteTodo
}
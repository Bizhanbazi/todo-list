import { subscribe } from './pubsub'
import { loadState, saveState } from './storage'
import { getState, setState } from './state'
import renderApp from '../ui/renderApp'
import initProjectController from '../controllers/projectController'
import initTodoController from '../controllers/todoController'
import Project from '../models/Project'

const initDefaultState = () => {
  const saved = loadState()

  if (saved) {
    setState(saved)
    return
  }

  const defaultProject = new Project('Default')

  setState({
    projects: [defaultProject],
    activeProjectId: defaultProject.id
  })
}

const initApp = () => {
  initDefaultState()

  renderApp()

  subscribe('stateChanged', state => {
    saveState(state)
    renderApp()
  })

  initProjectController()
  initTodoController()
}

export default initApp
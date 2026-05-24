import Project from '../models/Project'
import { getState, setState } from '../core/state'

const createProject = name => {
  const project = new Project(name)

  const state = getState()

  setState({
    ...state,
    projects: [...state.projects, project],
    activeProjectId: project.id
  })
}

const deleteProject = id => {
  const state = getState()

  const filtered = state.projects.filter(project => project.id !== id)

  setState({
    ...state,
    projects: filtered,
    activeProjectId: filtered[0]?.id || null
  })
}

const setActiveProject = id => {
  const state = getState()

  setState({
    ...state,
    activeProjectId: id
  })
}

export {
  createProject,
  deleteProject,
  setActiveProject
}
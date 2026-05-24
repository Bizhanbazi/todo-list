import {
  createProject,
  deleteProject,
  setActiveProject
} from '../services/projectService'

const initProjectController = () => {
  document.addEventListener('click', e => {
    if (e.target.matches('.project-btn')) {
      setActiveProject(e.target.dataset.id)
    }

    if (e.target.matches('.delete-project')) {
      deleteProject(e.target.dataset.id)
    }

    if (e.target.matches('.add-project')) {
  createProject(`Project ${Date.now()}`)
}
  })
}

export default initProjectController
import { getState } from '../core/state'

const renderSidebar = () => {
  const { projects, activeProjectId } = getState()

  return `
    <aside class="sidebar">
      <div class="sidebar-top">
        <h1>Projects</h1>
        <button class="add-project">+</button>
      </div>

      <div class="projects">
        ${projects.map(project => `
          <div class="project-row">
            <button
              class="project-btn ${project.id === activeProjectId ? 'active' : ''}"
              data-id="${project.id}"
            >
              ${project.name}
            </button>

            <button
              class="delete-project"
              data-id="${project.id}"
            >
              ×
            </button>
          </div>
        `).join('')}
      </div>
    </aside>
  `
}

export default renderSidebar
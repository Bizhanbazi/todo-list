import renderSidebar from './renderSidebar'
import renderTodos from './renderTodos'

const renderApp = () => {
  const app = document.getElementById('app')

  app.innerHTML = `
    <div class="layout">
      ${renderSidebar()}
      ${renderTodos()}
    </div>
  `
}
export default renderApp
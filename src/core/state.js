import { publish } from './pubsub'

let state = {
  projects: [],
  activeProjectId: null
}

const getState = () => state

const setState = newState => {
  state = newState
  publish('stateChanged', state)
}

export { getState, setState }
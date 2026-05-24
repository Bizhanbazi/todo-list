const events = {}

const subscribe = (event, callback) => {
  if (!events[event]) events[event] = []
  events[event].push(callback)
}

const publish = (event, data) => {
  if (!events[event]) return
  events[event].forEach(callback => callback(data))
}

export { subscribe, publish }
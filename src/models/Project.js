import generateId from '../utils/generateId'

export default class Project {
  constructor(name) {
    this.id = generateId()
    this.name = name
    this.todos = []
  }
}
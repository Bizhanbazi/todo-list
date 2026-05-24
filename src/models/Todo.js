import generateId from '../utils/generateId'

export default class Todo {
  constructor(title, description, dueDate, priority) {
    this.id = generateId()
    this.title = title
    this.description = description
    this.dueDate = dueDate
    this.priority = priority
    this.completed = false
  }
}
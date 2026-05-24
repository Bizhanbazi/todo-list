import { format } from 'date-fns'

const formatDate = date => format(new Date(date), 'MMM dd yyyy')

export default formatDate
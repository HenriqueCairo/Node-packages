const dateFn = require('date-fn')
const date = new Date()

console.log ("date:", date);

let formaDate = dateFn.date(date, 143)
console.log("date-fn:", formatDate);
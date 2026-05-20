const sentence = "  javascript — это просто!  "
const trimcast = sentence.trim()
const rerir = trimcast.slice(1, -1)
console.log(trimcast.slice(0, 1).toUpperCase()+rerir)

const name = 'Иван'
const familiia = 'Иванов'
const grypa = 'ИСР-21'
const srball = '4.75'
console.log(`Студент ${familiia} ${name}, группа ${grypa}, средний балл: ${srball}`)

const data = "2025-03-15"
const year = data.slice(0,4)
const month = data.slice(5,7)
const day = data.slice(8,10)
console.log(`${day}.${month}.${year}`)

const nodejs = "Node.js разработчик"
console.log(nodejs.startsWith("Node"), nodejs.endsWith("разработчик"))

const n = "42"
console.log(n.padStart(8,"0"))
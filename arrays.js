const num = [4, 5, 3, 5, 2, 4, 5, 3]
const sr = num.reduce((acc, n) => acc + n, 0)
const len = num.length
console.log((sr/len).toFixed(2))

const hor = num.filter(n => n > 3)
const horimap = hor.map(n => 'Оценка' +n)
console.log(hor, horimap)

const fruct = ["банан", "яблоко", "вишня", "абрикос", "груша"]
const sor = fruct.sort()
console.log(sor.join(', '))

const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const filter = products.filter(n => n.price < 10000)
const map = products.map(n => n.name)
const reduce = products.reduce((acc, n) => acc + n.price, 0)
console.log(filter, map, reduce)

const massiva = [12, 45, 7, 33, 18]
const sm = massiva.some(n => n > 40)
const ev = massiva.every(n => n > 5)
console.log(sm, ev)
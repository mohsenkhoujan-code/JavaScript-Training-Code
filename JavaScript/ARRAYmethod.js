let Example = ['a', 'B', 'c', 'D']
let basck = Example.map(levelletter)
let basck2 = Example.filter(el => {
    return el == el.toUpperCase()
})
let basck3 = Example.reduce((acc, el) => {
    return acc + ' ' + el
})
console.log(basck)
console.log(basck2)
console.log(basck3)
function levelletter(el) {
    let result = `lower case '${el}'`
    if (el == el.toUpperCase())
        result = `upper case '${el}'`
    return result
}

function opiz(a, b) {
    this.div = () => console.log(a / b)
    this.mul = () => console.log(a * b)
    this.sub = () => console.log(a - b)
    this.add = () => console.log(a + b)
    this.pow = () => console.log(Math.pow(a, b))
    this.sqrt = () => console.log(Math.sqrt(a))
    this.sin = () => console.log(Math.sin(a))
    this.cos = () => console.log(Math.cos(a))
    this.tan = () => console.log(Math.tan(a))
    this.aroundCircle = () => console.log((a + a) * Math.PI)
    this.areaCircle = () => console.log((a * a) * Math.PI)
}
const mul_div = new opiz(10, 5)
mul_div.sin()


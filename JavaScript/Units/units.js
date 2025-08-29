const div = document.getElementsByClassName('cols')
const divid = document.getElementById('cols')
const colors = ['red', 'green', 'tomato', 'blue', 'yellow', 'aqua', 'lightgreen', 'lightblue', 'magenta',
    'brown', 'pink', 'purple']
const foods = ['rice', 'sooshi', 'qormeSabzi', 'qaimeh', 'kebab', 'nodel']
const animals = ['mouse', 'zebra', 'penguin', 'bear', 'hours', 'fish', 'dog', 'wolf', 'kongaroo']
const Cars = ['ferari','mustang ford','mercidise bens','peykan','honda','hounday','microsoft']

let clearList = []
let stock = 0

function spans(...spot) {
    let sec = 0
    spot.forEach(setspan)
    function setspan(el) {
        const par = document.createElement('p')
        console.log(par)
        par.innerHTML = el + "<br>"
        par.id = `smas${sec}`
        par.style.color = colors[sec]
        par.style.fontSize = 25 + 'px'
        par.style.fontWeight = 500
        clearList.push(par)
        div[0].append(par)
        sec++
        stock++
    }
    divid.style.height = 'fit-content'
}
function clear() {
    console.clear()
    try {
        let els
        for (els of clearList) {
            document.getElementById(els.id).remove()
        }
    }
    catch(er){
        console.warn(er)
    }
}

function setColors() {
    clear()
    spans(...colors)
    console.log(setColors)
}
function setFoods() {
    clear()
    spans(...foods)
    console.log(setFoods)
}
function setAnimals() {
    clear()
    spans(...animals)
    console.log(setAnimals)
}
function setCars() {
    clear()
    spans(...Cars)
    console.log(setCars)
}
let man = 
{
    '@#!@#!@#213':['#@!@@!@#@12','runner']
}
console.log(man['@#!@#!@#213'])
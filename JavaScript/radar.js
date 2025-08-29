/*
class calc{
    static kayword = 'loosi'
    constructor(num1,num2){
        this.num1 = num1
        this.num2 = num2
    }
    add(){
        return this.num1+this.num2
    }
    sub(){
        return this.num1-this.num2
    }
    mul(){
        return this.num1*this.num2
    }
    div(){
        return this.num1/this.num2
    }
    pow(){
        return this.num1**this.num2
    }
    mathteknik(){
        this.sin = function(){
            let kick = []
            kick.push(Math.sin(this.num1))
            kick.push(Math.sin(this.num2))
            return kick
        }
    }
}
let fedio = new calc(129,20)

setTimeout(() => {document.getElementById('calc').innerText = fedio.add()},
1000)
setTimeout(() => {document.getElementById('calc').innerText = fedio.sub()},
3000)
setTimeout(() => {document.getElementById('calc').innerText = fedio.mul()},
6000)
setTimeout(() => {document.getElementById('calc').innerText = fedio.div()},
9000)
setTimeout(() => {document.getElementById('calc').innerText = fedio.pow()},
12000)
let mthtk = new fedio.mathteknik()
document.getElementById('sin').innerText = String(fedio.mathteknik.sin())
*/


/*
class parent {
    static father = 'keiros'
    static mother = 'hajar'
    static father_code = 1455212
    static mother_code = 4565645
    improv() {
        console.log(`father: ${parent.father} code: ${parent.father_code}`)
        console.log(`mother: ${parent.mother} code: ${parent.mother_code}`)
        console.log(`name: ${this.name} code: ${this.code}`)
    }
}
class first_child extends parent {
    how() {
        super.improv()
    }
    set name(newname) {
        if (newname > 0 || newname < 0) {
            console.error('your newname must be a string')
        }
        else
            this.name = newname

    }

}
let fc = new first_child()
fc.how()
//fc.improv()

class market {
    constructor(model, price) {
        this.model = model
        this.price = price
    }

    set model(new_model) {
        if (new_model > 0 || new_model < 0)
            console.error("Modify Error: the model must be a string")
        else
            this.model_ = new_model

    }
    set price(new_price) {
        if (new_price > 0) {
            this.price_ = new_price
            if (new_price > 100000) console.warn('Modify Warning: your price is so high')
        }
        else
            console.error("Modify Error: the price must be a number > 0")


    }
    get model() {
        return this.model_
    }
    get price() {
        return this.price_
    }
}
let mkt = new market('hai', 224542312)

mkt.model = 21424


*/

export class Dpysi {
    collection = []
    squad(start, step, stop) {
        //this.collection.length = 0
        this.str = 0
        this.ste = 1
        this.sto = 10
        let logo = 0
        while (true) {
            if(this.str >= this.sto) break
            this.collection.push(this.str)
            this.str += this.ste
            this.str *= -1
            this.ste *= -1
            

            
        }
        return this.collection
    
    }
    sortCollect(){
        let copycoll = [...this.collection]
        copycoll = copycoll.sort((a,b) => a - b)
        return copycoll
    }
}






/*
const datetime = new Date(1999999000000);
const str = new String()
const int = new Number()

console.log(datetime)
console.warn(str.concat(int.toFixed(datetime.getFullYear)))
*/
/*
export function cards(){
    let cards = ['queen','king','soldier','khesht','tag']
    let revolv = false
    let randcard = 0
    function randomCard(){
        let randCard = Math.floor(Math.random() * cards.length) + 0
        randcard = randCard
        revolv = cards[randCard]
        console.log(randCard)
    }
    function showRandCard(){
        console.log(revolv)
    }
    function play(){
        randomCard()
        showRandCard()
    }
    return {randomCard, showRandCard, play}

}*/


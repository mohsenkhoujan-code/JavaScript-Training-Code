console.log('Start barr')
let goal1,goal2

const s1 = document.getElementById('s1')
const s2 = document.getElementById('s2')

document.getElementById('gp').onclick = function(){
    goal1 = Math.floor(Math.random() * 10) + 0
    goal2 = Math.floor(Math.random() * 10) + 0
    s1.textContent = goal1
    s2.textContent = goal2
}
document.getElementById('re').onclick = function(){
    s1.textContent = 0
    s2.textContent = 0
}
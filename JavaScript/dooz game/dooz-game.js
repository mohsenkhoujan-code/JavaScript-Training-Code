// set background models

const shiftW = document.getElementById('shiftW')
const shiftD = document.getElementById('shiftD')

function releaseBack(typ) {
    const body = document.getElementById('body')
    const form = document.getElementById('form')
    const info = document.getElementById('info')
    const game = document.getElementById('game')
    if (typ) {
        body.classList.replace('bodyDark', 'body')
        form.classList.replace('formDark', 'form')
        info.classList.replace('infoDark', 'info')
    }
    else {
        body.classList.replace('body', 'bodyDark')
        form.classList.replace('form', 'formDark')
        info.classList.replace('info', 'infoDark')
    }
}

shiftW.onclick = () => {
    //if (!shiftW.checked) {
        releaseBack(true)
        console.log("CLICKED W")
    //}
}
shiftD.onclick = () => {
    //if (!shiftD.checked) {
        releaseBack(false)
        console.log("CLICKED D")
    //}
}
document.getElementById('lets').onclick = () => {
    if(!document.getElementById('user').value == ''){
        document.getElementById('form').style.display = 'none'
        document.getElementById('game').style.display = 'block'
    }
    else alert('enter a username')
}

// AddEventListener[]
let jvo = 
{
    '%##-###-###':'###-###-##@',
}




function alive(){
    // libs.style.backgroundColor = 'black'
    console.log('IRANIAN ARMY ')
}
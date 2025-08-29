let content = []
let axis = ['Hello my dear friend how are you']
const res = document.getElementById('res')

function setContent(iter){
    content.length = 0
    for(let i = 0;i < iter;i++){
        dice = Math.floor(Math.random()*6) + 1
        content.push(`<img src="Die_Faces${dice}.png" style="width:100px;height:100px;object-fit: cover;border: black solid 3px"> `)
    }
    console.log(content)
    res.innerHTML = content.join()
}

document.getElementById('roll').onclick = function(){
    const inp = document.getElementById('numb').value
    if(!isNaN(inp) && inp != '')
        setContent(Math.abs(Number(inp)))
    else
        setContent(1)
}
axis.forEach(same)

function same(element){
    let pos = Array.from(element)
    let cat = []
    console.log(`upcase: ${element.toUpperCase()}`)
    pos.forEach(repeat)
    function repeat(e){
        cat.push(`${element.charCodeAt(pos.indexOf(e))}`)
    }
    console.log(`ascii: ${cat.join('-')}`)

}

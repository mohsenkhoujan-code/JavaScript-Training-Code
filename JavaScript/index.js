const evi = document.getElementById('mytext')
const res = document.getElementById('res')

document.getElementById('btn').onclick = function(){
    let nstr = ['a','b','c','d','e','f','g','h','i','9','~']
    let tar = evi.value
    if(tar == '')
    {
        res.innerHTML = "<b><strong>Your textEdit haven't value</strong></b>"
        res.style.color = "red"
    }
    else if
    (
        tar[0] in nstr
    )
    {
        res.innerHTML = "<b><strong>Your value textEdit is'nt correct</strong></b>"
        res.style.color = "red"
    }
    else
    {
        let beiance = 'Normal'
        let numb = 'have not number'
        if(tar == tar.toUpperCase())
            beiance = 'Uppercase'
        else if(tar==tar.toLowerCase())
            beiance = "Lowercase"
        let artar = Array.from(tar)
        for (let index = 0; index < artar.length; index++) {
            const element = artar[index];
            if(element in nstr)
                numb = 'have number'
            
        }
        res.innerHTML = "<b><strong>it's ok</strong></b>; <i>"+beiance+"</i> - "+numb+" - <strong>Chars: "+artar.length+"</strong>"
        res.style.color = "green"
    }
}

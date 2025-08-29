let face = '○'
let enFace = '×'
let score = 0
let enScore = 0
document.getElementById("ys").textContent = score+''
document.getElementById("is").textContent = enScore+''
const spoils =
{
    "land1": false,
    "land2": false,
    "land3": false,
    "land4": false,
    "land5": false,
    "land6": false,
    "land7": false,
    "land8": false,
    "land9": false
}
let sn = '🙂'
let feller = 
'😀😁😂🤣😃😄😅😆😉😊😋😎😍😘🥰😗😙😚☺🙂🤗🤩🤔🤨😐😑😶🙄😏😣😥😮🤐😯😪😫🥱😴😌😛😜😝🤤😒😓😔😕🙃🤑😲☹🙁😖😞😟😤'

feller = [...feller]
let feller_text = [
    "Oh that's so easy !!! ",
    "You can't win me so leave",
    "Your so low, start must be fast",
    "Pay money me. if you do, i give in",
    "good job",
    "Worst start",
    "I cry for worst start",
    "Oh are you kidding me. this is so bad for start",
    "Oh that's so easy !!!",
    "Welcome to the hell"
]

const request =
{
    "@########": ["@#######%", 'none', "none"], // *beg
    "#@#######": ["#@####%##", 'none', "none"], // *flet
    "##@######": ["##@###%##", 'none', "none"], // *cep
    "###@#####": ["##%@#####", 'none', "none"], // *pino
    "####@####": ["%###@####", '😏', "good job"], // *bicl
    "#####@###": ["%####@###", 'none', "none"], // *bus
    "######@##": ["%#####@##", 'none', "none"], // *moon
    "#######@#": ["##%####@#", 'none', "none"], // *zero
    "########@": ["%#######@", 'none', "none"], // *hero
    // step two *beg
    "@@######%": ["@@%#####%", '😁', "Oh sorry"], // *skin
    "@#@#####%": ["@%@#####%", '😪', "Oh your so week"], // *bing
    "@##@####%": ["@##@##%#%", '🙄', "I think you are beginners"], // *amazon
    "@###@###%": ["@#%#@###%", '😊', "Don't hopless"],// *sega
    "@####@##%": ["@####@#%%", '😏', "Fine !!"],// *smake
    "@#####@#%": ["@##%##@#%", '😆', "Why !?"],// *pocker
    "@######@%": ["@####%#@%", '😜', "You do it !?"],// *space
    // step three *flet
    "@@####%##": ["@@%###%##", '😤', "just play"],// *show
    "#@@###%##": ["%@@###%##", '😊', "Don't worry men"],// *pirex
    "#@#@##%##": ["#@#@##%%#", '😊', "Don't worry men"],// *bomb
    "#@##@#%##": ["#@##@#%%#", '😚', "We are friend ♥"],// *btree
    "#@###@%##": ["#@#%#@%##", '😚', "We are friend ♥"],// *xtree
    "#@####%@#": ["#@##%#%@#", '😚', "Your so beatifull ♥"],// *farsi
    "#@####%#@": ["#@##%#%#@", '😚', "Your so beatifull ♥"],// *proxy
    // step four *cep
    "@#@###%##": ["@%@###%##", '😘', "I will win"],// *gang
    "##@@##%##": ["##@@##%%#", '😘', "No way"],// *horse
    "##@#@#%##": ["%#@#@#%##", '😜', "Hard lock for you"],// *pizza
    "##@##@%##": ["##@##@%#%", '😶', "Best turn"],// *rolls
    "##@###%@#": ["##@%##%@#", '😶', "Great"],// *trophy
    "##@###%#@": ["##@##%%#@", '😶', "Great"],
    // step five *pino
    "@#%@#####": ["@#%@##%##", '🤔', "I solve this"],
    "#@%@#####": ["#@%@%####", '🤔', "Wait !!"],
    "##%@@####": ["##%@@%###", '🤔', "I think"],
    "##%@#@###": ["##%@%@###", '😑', "I'm so sorry babe"],
    "##%@##@##": ["%#%@##@##", 'time', "time"],
    "##%@###@#": ["%#%@###@#", '🤠', "How old are you?"],
    "##%@####@": ["%#%@####@", '🤩', "I am smart"],
    // step six *bicl
    "%@##@####": ["%@##@##%#", '😮', "Wait !!"],
    "%#@#@####": ["%#@#@#%##", '😮', "Wait !!"],
    "%##@@####": ["%##@@%###", '🤔', "Fine !!"],
    "%###@@###": ["%##%@@###", '🤔', "I solve this !!"],
    "%###@##@#": ["%%##@##@#", '😘', "I'm smart you know"],
    // step seven *bus
    "%@###@###": ["%@##%@###", '🙄', "Easy"],
    "%#@##@###": ["%#@##@##%", '🙄', "This is not hard"],
    "%##@#@###": ["%##@%@###", '🙄', "So easy"],
    "%####@@##": ["%###%@@##", '😁', "Great !!!"],
    "%####@#@#": ["%#%##@#@#", '🤨', "Umm best action!!!"],
    "%####@##@": ["%#%##@##@", '😂', "he he he funny"],
    // step eight *moon
    "%@####@##": ["%@##%#@##", 'none', "none"],
    "%#@###@##": ["%#@#%#@##", '*😱', "WTF What i do that?"],
    "%##@##@##": ["%##@%#@##", 'time', "time"],
    "%###@#@##": ["%#%#@#@##", 'time', "time"],
    "%#####@@#": ["%#####@@%", 'time', "time"],
    "%#####@#@": ["%#####@%@", '😠', "No way"],
    // step nine *zero
    "@#%####@#": ["@#%##%#@#", '😃', "Are you ok?"],
    "#@%####@#": ["#@%#%##@#", '😃', "Are you ok?"],
    "##%#@##@#": ["#%%#@##@#", '😅', "I'm scared?"],
    "##%##@#@#": ["##%#%@#@#", '😌', "Amazing ♥"],
    "##%###@@%": ["##%###@@%", '😌', "Amazing ♥"],
    "##%####@@": ["##%###%@@", '😌', "Amazing ♥"],
    // step ten *hero
    "%@######@": ["%@#%####@", 'time', "time"],
    "%#@#####@": ["%#@##%##@", 'time', "time"],
    "%##@####@": ["%#%@####@", 'time', "time"],
    "%###@###@": ["%#%#@###@", 'time', "time"],
    "%######@@": ["%#####%@@", '😆', "Your so cute"],
    // over parent------------------------------------------------------------------------------
    // child step one *skin
    "@@%@####%": ["@@%@#%##%", '-😂', "369"], 
    "@@%#@###%": ["@@%#@%##%", '-😂', "369"],
    "@@%##@##%": ["@@%#%@##%", '🤔', "Ok ??"],
    "@@%###@#%": ["@@%##%@#%", '-🤣', "369"],
    "@@%####@%": ["@@%##%#@%", '-🤣', "369"],
    // child step two *bing
    "@%@@####%": ["@%@@##%#%", '🤔', "So"],
    "@%@#@###%": ["@%@#@#%#%", '🤔', "A second wait !!"],
    "@%@##@##%": ["@%@##@%#%", '😙', "Perfect"],
    "@%@###@#%": ["@%@%##@#%", '*😰', "Ohhhhhhhh shit"],
    "@%@####@%": ["@%@#%##@%", '😐', "It's not good"],
    // child step three *amazon
    "@@#@##%#%": ["@@#@##%%%", '-😁', "789"], 
    "@#@@##%#%": ["@#@@##%%%", '-😁', "789"], 
    "@##@@#%#%": ["@##@@#%%%", '-😁', "789"], 
    "@##@#@%#%": ["@##@#@%%%", '-😁', "789"], 
    "@##@##%@%": ["@#%@##%@%", '🤔', "wait !!!"], 
    // child step four *sega
    "@@%#@###%": ["@@%#@%##%", '-😄', "369"],
    "@#%@@###%": ["@#%@@%##%", '-🤣', "369"],
    "@#%#@@##%": ["@#%%@@##%", '😚', "dangerous !!!"],
    "@#%#@#@#%": ["@#%#@%@#%", '-😂', "369"],
    "@#%#@##@%": ["@#%#@%#@%", '-😂', "369"],
    // child step five *smake
    "@@###@#%%": ["@@###@%%%", '-😆', "789"],
    "@#@##@#%%": ["@#@##@%%%", '-😆', "789"],
    "@##@#@#%%": ["@##@#@%%%", '-😆', "789"],
    "@###@@#%%": ["@###@@%%%", '-😂', "789"],
    "@####@@%%": ["@##%#@@%%", '🤔', "Well !!"],
    // child step six *pocker
    "@@#%##@#%": ["@@%%##@#%", '😛', "Be a warior"],
    "@#@%##@#%": ["@%@%##@#%", '*🤯', "Howwwwwwww? !!!"],
    "@##%@#@#%": ["@#%%@#@#%", '🤔', "I win that's true !"],
    "@##%#@@#%": ["@##%%@@#%", '🤔', "If i can't win so i can draw !"],
    "@##%##@@%": ["@##%#%@@%", '😂', "Bang Bang !"],
    // child last step *space
    "@@###%#@%": ["@@%##%#@%", '-😂', "369"],
    "@#@##%#@%": ["@%@##%#@%", '🤔', "Oh so close!"],
    "@##@#%#@%": ["@#%@#%#@%", '-😍', "369"],
    "@####%@@%": ["@#%##%@@%", '-😍', "369"],
    // over -------------------------------------------------------------------------------------------
    // achild step one *show
    "@@%@##%##": ["@@%@%#%##", '-😁', "357"],
    "@#%@@#%##": ["@#%@@#%##", '🤔', "You don't know how to play"],
    "@#%@@#%##": ["@#%@%@%##", '-😏', "357"],
    "@#%@#@%##": ["@#%@%@%##", '-😏', "357"],
    "@#%@##%@#": ["@#%@%#%@#", '-😏', "357"],
    "@#%@##%#@": ["@#%@%#%#@", '-😏', "357"],
    // achild step two *pirex
    "%@@@##%##": ["%@@@##%#%", '🤨', "Oh my god"],    
    "%@@#@#%##": ["%@@%@#%##", '-😎', "147"],    
    "%@@##@%##": ["%@@%#@%##", '-😘', "147"],   
    "%@@###%@#": ["%@@%##%@#", '-😘', "147"],   
    "%@@###%#@": ["%@@%##%#@", '-😘', "147"],   
    // achild step three *bomb
    "@@#@##%%#": ["@@#@##%%%", '-🤣', "789"],
    "#@@@##%%#": ["#@#@@#%%%", '-😂', "789"],
    "#@#@@#%%#": ["#@#@@#%%%", '-🤩', "789"],
    "#@#@#@%%#": ["#@#@#@%%%", '-🤩', "789"],
    "#@#@##%%@": ["#@#@%#%%@", '🤔', "I know !!!"],
    // achild step four *btree
    "@@##@#%%#": ["@@##@#%%%", '-🤣', "789"],
    "#@@#@#%%#": ["#@@#@#%%%", '-😂', "789"],
    "#@#@@#%%#": ["#@#@@#%%%", '-🤣', "789"],
    "#@##@@%%#": ["#@##@@%%%", '-🤣', "789"],
    "#@##@#%%@": ["%@##@#%%@", '😑', "ohhhhhhh"],
    // achild step five *xtree
    "@@#%#@%##": ["@@%%#@%##", '🤔', "what's your jop?"],
    "#@#%@@%##": ["%@#%@@%##", '-😃', "147"],
    "#@#%#@%@#": ["%@#%#@%@#", '-😃', "147"],
    "#@#%#@%#@": ["%@#%#@%#@", '-😃', "147"],
    // achild step six *farsi
    "@@##%#%@#": ["@@%#%#%@#", '-😚', "357"],
    "#@@#%#%@#": ["%@@#%#%@#", '😃', "Easy"],
    "#@##%@%@#": ["#@%#%@%@#", '-😃', "357"],
    "#@##%#%@@": ["#@%#%#%@@", '-😂', "357"],
    // achild step seven *proxy
    "@@##%#%#@": ["@@%#%#%#@", '-😘', "357"],
    "#@@#%#%#@": ["%@@#%#%#@", '*😡', "Oh shiiiiiittttt !!!"],
    "#@#@%#%#@": ["#@%@%#%#@", '-😚', "357"],                                                           
    "#@##%@%#@": ["#@%#%@%#@", '-😚', "357"],                                                                                   
    // over -------------------------------------------------------------------------------------------
    // bchild step one *gang
    "@%@@##%##": ["@%@@##%%#", '🥰', "Love you"],
    "@%@#@#%##": ["@%@#@#%#%", '🥰', "Love you"],
    "@%@##@%##": ["@%@##@%#%", '🥰', "Love you"],
    "@%@###%@#": ["@%@#%#%@#", 'time', "Love you"],
    "@%@###%#@": ["@%@#%#%#@", '*😲', "No way no way no way"],
    // bchild step two *horse
    "@#@@##%%#": ["@#@@##%%%", '-🤣', "789"],
    "#@@@##%%#": ["#@@@##%%%", '-🤣', "789"],
    "##@@@#%%#": ["##@@@#%%%", '-🤣', "789"],
    "##@@#@%%#": ["##@@#@%%%", '-🤣', "789"],
    "##@@##%%@": ["#%@@##%%@", 'time', ""],
    // bchild step three *pizza
    "%@@#@#%##": ["%@@%@#%##", '-🤪', "147"],
    "%#@@@#%##": ["%#@@@%%##", '😪', "What !!?"],
    "%#@#@@%##": ["%#@%@@%##", '-🤫', "147"],
    "%#@#@#%@#": ["%#@%@#%@#", '-🤫', "147"],
    "%#@#@#%#@": ["%#@%@#%#@", '-🤫', "147"],
    // bchild step four *rolls
    "@#@##@%#%": ["@#@##@%%%", '-😛', "789"],
    "#@@##@%#%": ["#@@##@%%%", '-😛', "789"],
    "##@@#@%#%": ["##@@#@%%%", '-😛', "789"],
    "##@#@@%#%": ["##@#@@%%%", '-😛', "789"],
    "##@##@%@%": ["%#@##@%@%", '😎', "Oh damage"],
    // bhild step five *trophy
    "##@###%@#": ["##@%##%@#", '😶', "Great"],// *trophy













    
    
    
    





}
let field = "#########"
document.getElementById('land1').addEventListener('click', () => {
    if (spoils.land1) {
        document.getElementById('land1').innerText = face
        document.getElementById('land1').style.alignContent = 'center'
        document.getElementById('land1').style.fontSize = 120 + 'px'
        field = active(field, 0, '@')
        lands(false)
        let bis = '';
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND1',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land1 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)
    }
})

document.getElementById('land2').addEventListener('click', () => {
    if (spoils.land2) {
        document.getElementById('land2').innerText = face
        document.getElementById('land2').style.alignContent = 'center'
        document.getElementById('land2').style.fontSize = 120 + 'px'
        field = active(field, 1, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND2',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land2 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)
    }
})

document.getElementById('land3').addEventListener('click', () => {
    if (spoils.land3) {
        document.getElementById('land3').innerText = face
        document.getElementById('land3').style.alignContent = 'center'
        document.getElementById('land3').style.fontSize = 120 + 'px'
        field = active(field, 2, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND3',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land3 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)
    }

})

document.getElementById('land4').addEventListener('click', () => {
    if (spoils.land4) {
        document.getElementById('land4').innerText = face
        document.getElementById('land4').style.alignContent = 'center'
        document.getElementById('land4').style.fontSize = 120 + 'px'
        field = active(field, 3, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND4',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land4 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)

    }
})

document.getElementById('land5').addEventListener('click', () => {
    if (spoils.land5) {
        document.getElementById('land5').innerText = face
        document.getElementById('land5').style.alignContent = 'center'
        document.getElementById('land5').style.fontSize = 120 + 'px'
        field = active(field, 4, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND5',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land5 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)

    }
})

document.getElementById('land6').addEventListener('click', () => {
    if (spoils.land6) {
        document.getElementById('land6').innerText = face
        document.getElementById('land6').style.alignContent = 'center'
        document.getElementById('land6').style.fontSize = 120 + 'px'
        field = active(field, 5, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND6',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land6 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)

    }
})

document.getElementById('land7').addEventListener('click', () => {
    if (spoils.land7) {
        document.getElementById('land7').innerText = face
        document.getElementById('land7').style.alignContent = 'center'
        document.getElementById('land7').style.fontSize = 120 + 'px'
        field = active(field, 6, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND7',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land7 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)


    }
})

document.getElementById('land8').addEventListener('click', () => {
    if (spoils.land8) {
        document.getElementById('land8').innerText = face
        document.getElementById('land8').style.alignContent = 'center'
        document.getElementById('land8').style.fontSize = 120 + 'px'
        field = active(field, 7, '@')
        lands(false)
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND8',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land8 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)


    }
})

document.getElementById('land9').addEventListener('click', () => {
    if (spoils.land9) {
        document.getElementById('land9').innerText = face
        document.getElementById('land9').style.alignContent = 'center'
        document.getElementById('land9').style.fontSize = 120 + 'px'
        field = active(field, 8, '@')
        setTimeout(() => {
            bis = irobotBehave(request, field)
        }, 400)
        DEBUG(Document,'LAND9',field)
        setTimeout(() => {
            field = showScanX(request, field)
            spoils.land9 = false
            which(field, '%').forEach(e => { spoilmanage(e) })
            // bis.bis()
        }, 2000)

    }
})
function irobotBehave(req, choose) {
    let new_req = [...req[choose]]
    if(new_req[1] == 'time'){
        let today = new Date()
        console.log(today.getHours())
        if(today.getHours() >= 12 && today.getHours() <= 16){
            document.getElementById('irobot').innerText = '😢'
            document.getElementById('text').textContent = `time is ${today.getHours()}:${today.getMinutes()}:${today.getSeconds()} good afternoon`
        } 
        else if(today.getHours() >= 10 && today.getHours() <= 11){
            document.getElementById('irobot').innerText = '😵'
            document.getElementById('text').textContent = `time is ${today.getHours()}:${today.getMinutes()}:${today.getSeconds()} last time of morning`
        }
        else if(today.getHours() >= 6 && today.getHours() <= 11){
            document.getElementById('irobot').innerText = '😊'
            document.getElementById('text').textContent = `time is ${today.getHours()}:${today.getMinutes()}:${today.getSeconds()} good morning`
        }
        else if(today.getHours() >= 16 && today.getHours() <= 20){
            document.getElementById('irobot').innerText = '🙄'
            document.getElementById('text').textContent = `time is ${today.getHours()}:${today.getMinutes()}:${today.getSeconds()} night is near`
        }
        else if(today.getHours() >= 20 && today.getHours() <= today.getHours() + 6){
            document.getElementById('irobot').innerText = '🥱'
            document.getElementById('text').textContent = `time is ${today.getHours()}:${today.getMinutes()}:${today.getSeconds()} go sleep`
        }
    }
    else if(new_req[1][0] == '-'){
        let new_req1 = [...new_req[1]]
        new_req1 = new_req1.slice(1)
        document.getElementById('irobot').innerText = new_req1
        document.getElementById('text').textContent = new_req[2]
        setTimeout(()=>{
            try{
                for(let i=0;i < 3;i++){
                    document.getElementById(`land${new_req[2][i]}`).style.backgroundColor = "red"
                }
            }
            catch(er){
                console.warn(er)
            }
            
        },1560)
        
        over(true)
    }
    else if(new_req[1][0] == '*'){
        sn = '😨'
        let new_req1 = [...new_req[1]]
        new_req1 = new_req1.slice(1)
        console.log(new_req)
        new_req1 = new_req1.join('')
        document.getElementById('irobot').innerText = new_req1
        document.getElementById('text').textContent = new_req[2]
    }
    else if(new_req[1] !== "none"){
        document.getElementById('irobot').innerText = new_req[1]
        document.getElementById('text').textContent = new_req[2]
    }
    else{
        document.getElementById('irobot').innerText = feller[
            Math.floor(Math.random() * feller.length) + 0
        ]
        document.getElementById('text').innerText = feller_text[
            Math.floor(Math.random() * feller_text.length) + 0
        ]
    }
        
    

}
function showScanX(req, choose) {
    let new_req = [...req[choose]]
    let bio = 0
    for (let index = 0; index < req.length; index++) {
        const element = array[index];
    }
    new_req = [...new_req[0]]
    new_req.forEach((e) => {
        if (e === '@') {
            document.getElementById(`land${bio + 1}`).innerText = face
            document.getElementById(`land${bio + 1}`).style.alignContent = 'center'
            document.getElementById(`land${bio + 1}`).style.fontSize = 120 + 'px'
        }

        else if (e === '%') {
            document.getElementById(`land${bio + 1}`).innerText = enFace
            document.getElementById(`land${bio + 1}`).style.alignContent = 'center'
            document.getElementById(`land${bio + 1}`).style.fontSize = 120 + 'px'

        }
        else if (e === '#') {
            document.getElementById(`land${bio + 1}`).innerText = ''
            document.getElementById(`land${bio + 1}`).style.alignContent = 'center'
            document.getElementById(`land${bio + 1}`).style.fontSize = 120 + 'px'
        }
        bio++
        document.getElementById('irobot').innerText = sn
        console.log(spoils)

    })
    lands(true)
    return new_req.join('')
}

function active(c, num, cid) {
    let apl = []
    for (let index = 0; index < c.length; index++) {
        const element = c[index];
        if (index == num) apl.push(cid)
        else apl.push(element)
    }
    DEBUG(active,'APL',apl.join(''))
    return apl.join('')
}

function lands(type) {
    spoils.land1 = type
    spoils.land2 = type
    spoils.land3 = type
    spoils.land4 = type
    spoils.land5 = type
    spoils.land6 = type
    spoils.land7 = type
    spoils.land8 = type
    spoils.land9 = type
    return type
}
function spoilmanage(numb) {
    console.log('DEBUG::ROOT::SPOILMANAGE -> numb::' + numb)
    if (numb == 0) { spoils.land1 = false; DEBUG(spoilmanage, 'if:numb==0', numb) }
    else if (numb == 1) { spoils.land2 = false; DEBUG(spoilmanage, 'if:numb==1', numb) }
    else if (numb == 2) { spoils.land3 = false; DEBUG(spoilmanage, 'if:numb==2', numb) }
    else if (numb == 3) { spoils.land4 = false; DEBUG(spoilmanage, 'if:numb==3', numb) }
    else if (numb == 4) { spoils.land5 = false; DEBUG(spoilmanage, 'if:numb==4', numb) }
    else if (numb == 5) { spoils.land6 = false; DEBUG(spoilmanage, 'if:numb==5', numb) }
    else if (numb == 6) { spoils.land7 = false; DEBUG(spoilmanage, 'if:numb==6', numb) }
    else if (numb == 7) { spoils.land8 = false; DEBUG(spoilmanage, 'if:numb==7', numb) }
    else if (numb == 8) { spoils.land9 = false; DEBUG(spoilmanage, 'if:numb==8', numb) }
    console.log('-----------------------------------------------------------------------------------')
}
document.getElementById('pl').onclick = () => {
    lands(true)
    document.getElementById('text').textContent = "yes, let's go honey"
    document.getElementById('pl').textContent = "Replay"
}
function DEBUG(root, inc, msg) {
    console.log('DEBUG::ROOT::' + root.name.toUpperCase() + ' -> ' + inc + '::' + msg)
}
function which(req, over) {
    let concat = []
    for (let index = 0; index < req.length; index++) {
        const element = req[index];
        if (element == over) concat.push(index)
    }
    return concat
}

let lands_ = true
function over(who){
    
    if(who) enScore += 1
    else score += 1
    document.getElementById('ys').textContent = score+''
    document.getElementById('is').textContent = enScore+''
    function bis(){
        if(lands_){
            setTimeout(() => {lands(false);console.warn("REACH")},2000)
        }
        
    }
    bis()
    return {bis}
}
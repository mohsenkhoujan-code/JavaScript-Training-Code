
const wind = document.getElementById('body')
let colors = ['green', 'blue', 'gray', 'magenta', 'aqua', 'yellow', 'purple', 'brown']

class ChooseColor {
    static outcolor = 'red'
    static color = 0
    static vip = false
    active() {
        if (!ChooseColor.vip) {
            ChooseColor.color = colors[Math.floor(Math.random() * colors.length) + 0]
            colors = colors.filter(c => {
                return c != ChooseColor.color
            })
            colors.push(ChooseColor.outcolor)
            ChooseColor.outcolor = ChooseColor.color
            ChooseColor.vip = true
        }
        else {
            ChooseColor.color = colors[Math.floor(Math.random() * colors.length) + 0]
            colors = colors.filter(c => {
                return c != ChooseColor.color
            })
            colors.push(ChooseColor.outcolor)
            ChooseColor.outcolor = ChooseColor.color
            ChooseColor.vip = false
        }
        console.log(colors,':',ChooseColor.color)
        return ChooseColor.color

        //let color = colors[Math.floor(Math.random() * colors.length) + 0]
    }
}


const ccolor1 = new ChooseColor()
const ccolor2 = new ChooseColor()
const ccolor3 = new ChooseColor()
const ccolor4 = new ChooseColor()
const ccolor5 = new ChooseColor()
const ccolor6 = new ChooseColor()

function ballmove_1() {
    let Left = 0
    let Top = 0
    let appl = 1
    let appt = 0
    let disko = [-1, 1]
    const ball = document.getElementById('ball')
    function display() {
        if (Left < 0) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor1.active()
        }
        else if (Left + ball.offsetWidth > wind.offsetWidth) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor1.active()
        }

        if (Top < 0) {
            appt *= -1
            ball.style.backgroundColor = ccolor1.active()
        }
        else if (Top + ball.offsetHeight > 660) {
            appt *= -1
            ball.style.backgroundColor = ccolor1.active()
        }

        Left += appl
        Top += appt
        ball.style.left = Left + 'px'
        ball.style.top = Top + 'px'
    }
    return { display }
}

function ballmove_2() {
    let Left = -64
    let Top = 0
    let appl = 1
    let appt = 0
    let disko = [-1, 1]
    const ball = document.getElementById('ball1')
    function display() {
        if (Left < -64) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor2.active()
        }
        else if (Left + ball.offsetWidth > wind.offsetWidth-64) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor2.active()
        }

        if (Top < 0) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor2.active()
        }
        else if (Top + ball.offsetHeight > 660) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor2.active()
        }

        Left += appl
        Top += appt
        ball.style.left = Left + 'px'
        ball.style.top = Top + 'px'
    }
    return { display }
}

function ballmove_3() {
    let Left = -64*2
    let Top = 0
    let appl = 1
    let appt = 0
    let disko = [-1, 1]
    const ball = document.getElementById('ball2')
    function display() {
        if (Left < -64*2) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor3.active()
        }
        else if (Left + ball.offsetWidth > wind.offsetWidth-64*2) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor3.active()
        }

        if (Top < 0) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor3.active()
        }
        else if (Top + ball.offsetHeight > 660) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor3.active()
        }

        Left += appl
        Top += appt
        ball.style.left = Left + 'px'
        ball.style.top = Top + 'px'
    }
    return { display }
}

function ballmove_4() {
    let Left = -64*3
    let Top = 0
    let appl = 1
    let appt = 0
    let disko = [-1, 1]
    const ball = document.getElementById('ball3')
    function display() {
        if (Left < -64*3) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor4.active()
        }
        else if (Left + ball.offsetWidth > wind.offsetWidth-64*3) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor4.active()
        }

        if (Top < 0) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor4.active()
        }
        else if (Top + ball.offsetHeight > 660) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor4.active()
        }

        Left += appl
        Top += appt
        ball.style.left = Left + 'px'
        ball.style.top = Top + 'px'
    }
    return { display }
}

function ballmove_5() {
    let Left = -64*4
    let Top = 0
    let appl = 1
    let appt = 0
    let disko = [-1, 1]
    const ball = document.getElementById('ball4')
    function display() {
        if (Left < -64*4) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor5.active()
        }
        else if (Left + ball.offsetWidth > wind.offsetWidth-64*4) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor5.active()
        }

        if (Top < 0) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor5.active()
        }
        else if (Top + ball.offsetHeight > 660) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor5.active()
        }

        Left += appl
        Top += appt
        ball.style.left = Left + 'px'
        ball.style.top = Top + 'px'
    }
    return { display }
}

function ballmove_6() {
    let Left = -64*5
    let Top = 0
    let appl = 1
    let appt = 0
    let disko = [-1, 1]
    const ball = document.getElementById('ball5')
    function display() {
        if (Left < -64*5) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor6.active()
        }
        else if (Left + ball.offsetWidth > wind.offsetWidth-64*5) {
            appl *= -1;
            appt = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor6.active()
        }

        if (Top < 0) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor6.active()
        }
        else if (Top + ball.offsetHeight > 660) {
            appt *= -1
            appl = disko[Math.floor(Math.random() * 2) + 0]
            ball.style.backgroundColor = ccolor6.active()
        }

        Left += appl
        Top += appt
        ball.style.left = Left + 'px'
        ball.style.top = Top + 'px'
    }
    return { display }
}
function action() {
    let bm1 = ballmove_1()
    let bm2 = ballmove_2()
    let bm3 = ballmove_3()
    let bm4 = ballmove_4()
    let bm5 = ballmove_5()
    let bm6 = ballmove_6()
    setInterval(bm1.display, 5)
    setInterval(bm2.display, 5)
    setInterval(bm3.display, 5)
    setInterval(bm4.display, 5)
    setInterval(bm5.display, 5)
    setInterval(bm6.display, 5)
}
try{
    const aim = 0
}
catch(error){
    console.warn(error)
}
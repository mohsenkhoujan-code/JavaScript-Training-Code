let ball = document.getElementById("ball");
let top_ = 1;
let left_ = 1;

document.getElementById("right").onclick = function(){
    left_ += 5.5
    eva()

}
document.getElementById("left").onclick = function(){
    left_ -= 5.5
    eva()

}
document.getElementById("up").onclick = function(){
    top_ -= 5.5
    eva()

}
document.getElementById("down").onclick = function(){
    top_ += 5.5
    eva()

}
function eva(){
    // &&
    if(top_ <= 0 || top_ >= 570){
        console.log("VEST SX")
        document.getElementById('msg').style.visibility = "visible"
        document.getElementById('pr').style.backgroundColor = "#e10d0d"
        ball.style.display = 'none'
    }
    if(left_ <= 0 || left_ >= 770){
        console.log("VEST SX")
        document.getElementById('msg').style.visibility = "visible"
        document.getElementById('pr').style.backgroundColor = "#e10d0d"
        ball.style.display = 'none'
    }
    console.log("top: "+top_)
    console.log("left: "+left_)
    ball.style.top = top_+"px"
    ball.style.left = left_+"px"
}
let spire = {
    python : function(){
        console.log('1')
    }
}
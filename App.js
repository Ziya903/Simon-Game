let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0 ;
let highestScore = 0;
let h2 = document.querySelector("h2");
let highScore = document.querySelector("#highScore");
let btns = document.querySelectorAll(".btn");
let colors = ["yellow","green","red","blue"];


document.addEventListener("keypress",function(){
    if(started == false){
        console.log("Game is started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function () {
       btn.classList.remove("flash"); 
    }, 250);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function () {
       btn.classList.remove("userFlash"); 
    }, 250);
}
function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random() * 4);
    let randColor = colors[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
           setTimeout(levelUp,1000);
        }
    }else{
        if(level>highestScore){
            highestScore = level;
            highScore.innerText = highestScore;
        }
        h2.innerHTML=`Game over! Your score was <b>${level}</b> <br>Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },200);
        reset();
    }
}


function btnPress(){
    let btn = this;
    userFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
}
for(btn of btns){
    btn.addEventListener("click",btnPress);
}


function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
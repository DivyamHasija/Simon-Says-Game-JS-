let gameSeq = [];
let userSeq = [];

let btns = ["yellow" , "red", "green" , "purple"];

let started = false;
let level = 0;
let highScore = 0;

let h2 = document.querySelector("h2");
let h3 = document.createElement("h3");
h3.innerText = `High score : ${highScore}`;
document.body.insertBefore(h3, h2.nextSibling); // insert after h2

document.addEventListener("keypress",function(){
  if(started == false){ //ek hi baar game start karwane ke liye \.Matlab abhi tak game start nhi hua toh.
    console.log("game is started");
    started = true;
  }

  levelUp();
})

function gameFlash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash")
  }, 250)
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
      btn.classList.remove("userflash")
    }, 250)
  }

function levelUp(){
    userSeq = []; //Major thing
    level++;
    h2.innerText = `Level ${level}`
    h3.innerText = `High Score: ${highScore}`;
    //random button choose
    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`)
    // console.log(randIdx);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkAns(idx){
//   console.log(`curr level : ${level}`);
if(gameSeq[idx] === userSeq[idx]){
    console.log("same value");
    if(userSeq.length == gameSeq.length){
        setTimeout(levelUp,1000);
    }
}
else{
    if (level > highScore) {
            highScore = level;
    }
    
    h2.innerHTML = `Game Over!Your score was <b>${level}.</b> <br> Press any key to start again.`
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor = "white";
    }, 150);

    h3.innerText = `High Score: ${highScore}`
    reset();

}
}

function btnpress(){
   console.log(this);
   btn = this;
   userFlash(btn);

   userColor = btn.getAttribute("id");
   console.log(userColor);
   userSeq.push(userColor);

   checkAns(userSeq.length-1);
}

allBtns = document.querySelectorAll(".btn");
for (btn of allBtns){
    btn.addEventListener("click",btnpress)
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
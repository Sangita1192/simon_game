let gameSeq = [];
let playerSeq = [];
let gameState = false;
let level = 0;
let colors = ['green', 'yellow', 'pink', 'orange'];
let score = 0;
let highestScore =0;

let gameText = document.querySelector('h2');
let allBtns = document.querySelectorAll('.btn');
let body = document.querySelector('body');

for (btn of allBtns) {
    btn.addEventListener('click', playerPressedBtn);
}

document.addEventListener('keypress', function () {
    if (gameState == false) {
        gameState = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add('flash');
    setTimeout(() => {
        btn.classList.remove('flash');
    }, 250);
}

function playerFlash(btn) {
    btn.classList.add('playerFlash');
    setTimeout(function () {
        btn.classList.remove('playerFlash');
    }, 250)
}

function playerPressedBtn() {
    if(!gameState) return;
    let pressedBtn = this;
    playerFlash(pressedBtn);
    let pressedBtnColor = pressedBtn.getAttribute('id');
    playerSeq.push(pressedBtnColor);
    checkBtn();
}

function levelUp() {
    playerSeq = [];
    level++;
    gameText.innerText = `Level: ${level}`;
    let idx = Math.floor(Math.random() * 4);
    let randomColor = colors[idx];
    gameSeq.push(randomColor);
    let randomBtn = document.querySelector(`.${randomColor}`);
    gameFlash(randomBtn);
}

function checkBtn() {
    let idx = playerSeq.length - 1;
    if (gameSeq[idx] == playerSeq[idx]) {
        if (playerSeq.length == gameSeq.length) {
            setTimeout(levelUp, 200);
            score += 10;
        }
    } else {
        body.classList.add('gameOver');
        setTimeout(() => {
            body.classList.remove('gameOver')
        }, 250);
        highScore();
        gameText.innerHTML = `GAME OVER! Your Score was ${score}. </br> Highest Score is ${highestScore} </br> Press any key to restart`;
        resetGame();
    } 
}

function resetGame() {
    playerSeq = [];
    gameSeq = [];
    gameState = false;
    level = 0;
    score = 0;
}


function highScore(){
    if(score >= highestScore){
        highestScore = score;
    }
}
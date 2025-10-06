let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;
let highScore = 0; // Track highest score

let h2 = document.querySelector("h2");

// Load saved high score if exists
if (localStorage.getItem("highScore")) {
    highScore = Number(localStorage.getItem("highScore"));
}

// Step 1: When the key is pressed for the first time
document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game started");
        started = true;
        levelUp();
    }
});

// Step 2: Flash button and increase the level one by one
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    // As the new level starts, reset user sequence
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    // Random button to flash
    let randIdx = Math.floor(Math.random() * 4); // ✅ fixed to include all 4 colors
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log("Game Sequence:", gameSeq);
    gameFlash(randBtn);
}

// Step 3: Check user’s answer
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        // Update high score if needed
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }

        h2.innerHTML = `Game Over! Your score was <b>${level}</b><br>Highest Score: <b>${highScore}</b><br><br>Press any key to restart`;

        // Flash red background on game over
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);

        reset();
    }
}

// Step 4: Handle user button clicks
function btnPress() {
    let btn = this;
    userFlash(btn);

    let userColor = btn.getAttribute("class").split(" ")[1]; // Extract color
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

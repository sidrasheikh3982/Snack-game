const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModel = document.querySelector(".start-game");
const gameOverModel = document.querySelector(".game-over");
const restartbtn = document.querySelector(".btn-restart");

const highscoreElement = document.querySelector("#high-score");
const scoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");

const blockheight = 50;
const blockwidth = 50;

let highscore = Number(localStorage.getItem("highscore")) || 0;
let score = 0;
let time = "00-00";


// highscore screen par show
highscoreElement.innerText = highscore;
scoreElement.innerText = score;
timeElement.innerText = time;


const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockheight);

let interval = null;
let timerinvalid = null;


let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
};


const blocks = [];


let snake = [
    {
        x: 1,
        y: 3
    }
];


let direction = "right";


// ===============================
// CREATE BLOCKS
// ===============================

for (let row = 0; row < rows; row++) {

    for (let col = 0; col < cols; col++) {

        const block = document.createElement("div");

        block.classList.add("block");

        board.appendChild(block);

        blocks[`${row}-${col}`] = block;
    }
}


// ===============================
// RENDER
// ===============================

function render() {

    let head = null;


    // FOOD SHOW
    blocks[`${food.x}-${food.y}`].classList.add("food");


    // ===============================
    // CREATE NEW HEAD
    // ===============================

    if (direction === "left") {

        head = {
            x: snake[0].x,
            y: snake[0].y - 1
        };

    }

    else if (direction === "right") {

        head = {
            x: snake[0].x,
            y: snake[0].y + 1
        };

    }

    else if (direction === "up") {

        head = {
            x: snake[0].x - 1,
            y: snake[0].y
        };

    }

    else if (direction === "down") {

        head = {
            x: snake[0].x + 1,
            y: snake[0].y
        };

    }


    // ===============================
    // GAME OVER
    // ===============================

    if (
        head.x < 0 ||
        head.x >= rows ||
        head.y < 0 ||
        head.y >= cols
    ) {

        clearInterval(interval);

        modal.style.display = "flex";

        startGameModel.style.display = "none";

        gameOverModel.style.display = "flex";

        return;
    }


    // ===============================
    // OLD SNAKE REMOVE
    // ===============================

    snake.forEach(segment => {

        const block = blocks[`${segment.x}-${segment.y}`];

        if (block) {
            block.classList.remove("fill");
        }

    });


    // ===============================
    // FOOD EAT
    // ===============================

    if (head.x === food.x && head.y === food.y) {

        // old food remove
        blocks[`${food.x}-${food.y}`].classList.remove("food");


        // score increase
        score += 10;

        scoreElement.innerText = score;


        // highscore check
        if (score > highscore) {

            highscore = score;

            localStorage.setItem("highscore", highscore);

            highscoreElement.innerText = highscore;
        }


        // new food
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols)
        };


        // new food show
        blocks[`${food.x}-${food.y}`].classList.add("food");


        // snake grow
        snake.unshift(head);

    }

    else {

        // normal movement
        snake.unshift(head);

        // tail remove
        snake.pop();

    }


    // ===============================
    // NEW SNAKE SHOW
    // ===============================

    snake.forEach(segment => {

        const block = blocks[`${segment.x}-${segment.y}`];

        if (block) {
            block.classList.add("fill");
        }

    });

}


// ===============================
// INITIAL RENDER
// ===============================

render();


// ===============================
// START GAME
// ===============================

startButton.addEventListener("click", function () {

    modal.style.display = "none";

    clearInterval(interval);

    interval = setInterval(() => {
        render();
    }, 300);


    timerinvalid = setInterval(() => {

        let [min, sec] = time.split("-").map(Number);

        if (sec == 59) {
            min += 1;
            sec = 0;
        } else {
            sec += 1;
        }

        time = `${min}-${sec}`;

        timeElement.innerText = time;

    }, 1000); // 1 second
});
// ===============================
// RESTART GAME
// ===============================

restartbtn.addEventListener("click", restartGame);


function restartGame() {

    // old interval stop
    clearInterval(interval);


    // ===============================
    // OLD SNAKE REMOVE
    // ===============================

    snake.forEach(segment => {

        const block = blocks[`${segment.x}-${segment.y}`];

        if (block) {
            block.classList.remove("fill");
        }

    });


    // ===============================
    // SCORE RESET
    // ===============================

    score = 0;

    scoreElement.innerText = "0";


    // ===============================
    // TIME RESET
    // ===============================

    time = "00-00";

    timeElement.innerText = time;


    // ===============================
    // OLD FOOD REMOVE
    // ===============================

    blocks[`${food.x}-${food.y}`].classList.remove("food");


    // ===============================
    // SNAKE RESET
    // ===============================

    snake = [
        {
            x: 1,
            y: 3
        }
    ];


    // ===============================
    // DIRECTION RESET
    // ===============================

    direction = "right";


    // ===============================
    // NEW FOOD
    // ===============================

    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };


    blocks[`${food.x}-${food.y}`].classList.add("food");


    // ===============================
    // MODAL HIDE
    // ===============================

    modal.style.display = "none";


    // ===============================
    // GAME START AGAIN
    // ===============================



}


// ===============================
// KEYBOARD
// ===============================

addEventListener("keydown", (event) => {

    if (event.key === "ArrowUp") {

        direction = "up";

    }

    else if (event.key === "ArrowRight") {

        direction = "right";

    }

    else if (event.key === "ArrowLeft") {

        direction = "left";

    }

    else if (event.key === "ArrowDown") {

        direction = "down";

    }

});
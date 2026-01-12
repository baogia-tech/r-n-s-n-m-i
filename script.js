const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const box = 20;
const canvasSize = 400;

let speed = 140;
let game;

let snake = [{ x: 200, y: 200 }];
let direction = "RIGHT";

let food = randomFood();
let score = 0;

let loseCount = 0;

const loseMessages = [
    "Thua rùi kìa bn Mai gà :>>>",
    "Thua lần 2 rồi đó 😏 Tay hơi non nha",
    "Lần 3 vẫn thua à 😭 Thôi nghỉ đi",
    "Hết cứu 😆"
];

document.addEventListener("keydown", changeDirection);

function changeDirection(e) {
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // vẽ rắn
    snake.forEach((part, i) => {
        ctx.fillStyle = i === 0 ? "green" : "lightgreen";
        ctx.fillRect(part.x, part.y, box, box);
    });

    // vẽ mồi
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    let newHead = { x: headX, y: headY };

    if (
        headX < 0 || headY < 0 ||
        headX >= canvasSize || headY >= canvasSize ||
        collision(newHead, snake)
    ) {
        gameOver();
        return;
    }

    if (headX === food.x && headY === food.y) {
        score++;
        document.getElementById("score").innerText = score;
        food = randomFood();
    } else {
        snake.pop();
    }

    snake.unshift(newHead);
}

function collision(head, body) {
    return body.some(p => p.x === head.x && p.y === head.y);
}

function randomFood() {
    return {
        x: Math.floor(Math.random() * (canvasSize / box)) * box,
        y: Math.floor(Math.random() * (canvasSize / box)) * box
    };
}

function gameOver() {
    clearInterval(game);
    loseCount++;

    let msg = loseMessages[Math.min(loseCount - 1, loseMessages.length - 1)];
    document.querySelector("#gameOver h2").innerText = msg;
    document.getElementById("finalScore").innerText = score;
    document.getElementById("gameOver").style.display = "flex";
}

function restartGame() {
    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;

    document.getElementById("score").innerText = score;
    document.getElementById("gameOver").style.display = "none";

    food = randomFood();
    game = setInterval(draw, speed);
}

game = setInterval(draw, speed);

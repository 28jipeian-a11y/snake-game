
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const size = 16;

let snake, apple, direction, nextDirection;
let score = 0;
let playing = false;
let timer;

function reset() {
  snake = [{x: 10, y: 10}];
  direction = "right";
  nextDirection = "right";
  score = 0;
  apple = {x: 5, y: 5};

  document.getElementById("score").textContent = score;
  document.getElementById("message").textContent = "¡Come las manzanas!";

  draw();
}

function draw() {
  ctx.fillStyle = "#222238";
  ctx.fillRect(0, 0, 320, 320);

  ctx.fillStyle = "red";
  ctx.fillRect(apple.x * size, apple.y * size, size, size);

  snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? "#62ff83" : "#27c85a";
    ctx.fillRect(part.x * size, part.y * size, size - 1, size - 1);
  });
}

function changeDirection(dir) {
  const opposite = {
    up: "down",
    down: "up",
    left: "right",
    right: "left"
  };

  if (dir !== opposite[direction]) {
    nextDirection = dir;
  }
}

function endGame() {
  clearInterval(timer);
  playing = false;
  document.getElementById("message").textContent =
    "¡Game Over! Puntos: " + score;
}

function move() {
  direction = nextDirection;

  const head = {...snake[0]};

  if (direction === "up") head.y--;
  if (direction === "down") head.y++;
  if (direction === "left") head.x--;
  if (direction === "right") head.x++;

  if (
    head.x < 0 || head.x >= 20 ||
    head.y < 0 || head.y >= 20 ||
    snake.some(part => part.x === head.x && part.y === head.y)
  ) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === apple.x && head.y === apple.y) {
    score++;
    document.getElementById("score").textContent = score;

    do {
      apple = {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
      };
    } while (snake.some(part =>
      part.x === apple.x && part.y === apple.y
    ));
  } else {
    snake.pop();
  }

  draw();
}

function startGame() {
  clearInterval(timer);
  reset();
  playing = true;
  timer = setInterval(move, 150);
}

document.getElementById("start").addEventListener("click", startGame);

document.querySelectorAll("[data-dir]").forEach(button => {
  button.addEventListener("click", () => {
    if (playing) changeDirection(button.dataset.dir);
  });
});

document.addEventListener("keydown", event => {
  const keys = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right"
  };

  if (keys[event.key] && playing) {
    event.preventDefault();
    changeDirection(keys[event.key]);
  }
});

reset();
  

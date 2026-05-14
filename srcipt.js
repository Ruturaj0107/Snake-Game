const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const restartButton = document.querySelector('.btn-restart');
const modal = document.querySelector('.modal');
const startGameHandle = document.querySelector('.start-game');
const gameOverHandle = document.querySelector('.restart-game');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timerElement = document.querySelector('#time');


const blockHeight = 25;
const blockWidth = 25;

let highScore = localStorage.getItem('highScore') ? parseInt(localStorage.getItem('highScore')) : 0;
let score = 0;
let time = '00:00';

highScoreElement.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let intervalId = null;
let timerIntervalId = null;

let food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};

const blocks = [];
let snake = [{
    x: 1, y: 3
},{
    x: 1, y: 4
},{
    x: 1, y: 5
}];
let direction = 'down';        

// for (let i = 0; i < rows * cols; i++) {
//     const block = document.createElement('div');
//     block.classList.add('block');
//     board.appendChild(block);
// }

for (let i = 0; i< rows; i++){
    for (let j = 0; j< cols; j++){
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        blocks[`${i},${j}`] = block;
    }
}

function render() {
    let head = null;
    // Render food
    blocks[`${food.x},${food.y}`].classList.add('food');
    
    // Render snake
    if (direction === 'left'){
        head = {x: snake[0].x, y: snake[0].y - 1};
    }else if (direction === 'right'){
        head = {x: snake[0].x, y: snake[0].y + 1};
    }else if (direction === 'up'){
        head = {x: snake[0].x - 1, y: snake[0].y};
    }else if (direction === 'down'){
        head = {x: snake[0].x + 1, y: snake[0].y};
    }


    // wall collision logic
    if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
        clearInterval(intervalId);
        // alert('Game Over');
        modal.style.display = 'flex';
        startGameHandle.style.display = 'none';
        gameOverHandle.style.display = 'flex';
        return;
    }


    
    // food consumption logic
    if (head.x === food.x && head.y === food.y){
        blocks[`${food.x},${food.y}`].classList.remove('food');
        snake.push(snake[snake.length - 1]);
        food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
        blocks[`${food.x},${food.y}`].classList.add('food');
        
        score += 10;
        scoreElement.innerText = score;

        if (score > highScore){
            highScore = score;
            localStorage.setItem('highScore', highScore.toString());
        }
    }


    snake.forEach(segment => {
       blocks[`${segment.x},${segment.y}`].classList.remove('fill');
    });

    snake.unshift(head);
    snake.pop();




    snake.forEach(segment => {
       blocks[`${segment.x},${segment.y}`].classList.add('fill');
    });
}

// intervalId = setInterval(() => {
//     render();
// }, 350);

startButton.addEventListener('click', () => {
    modal.style.display = 'none';
    intervalId = setInterval(() => {
        render();
    }, 300);
    timerIntervalId = setInterval(() => {
        let [mins, secs] = time.split(':').map(Number);
        if (secs === 59){
            mins += 1;
            secs = 0;
        } else {
            secs += 1;
        }
        time = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        timerElement.innerText = time;
    }, 1000);
});

restartButton.addEventListener('click', restartGame);

function restartGame(){
    blocks[`${food.x},${food.y}`].classList.remove('food');
    snake.forEach(segment => {
       blocks[`${segment.x},${segment.y}`].classList.remove('fill');
    });

    score = 0;
    time = '00:00';

    scoreElement.innerText = score;
    timerElement.innerText = time;
    highScoreElement.innerText = highScore;

    // Reset snake
    direction = 'down';
    modal.style.display = 'none';
    snake = [{
        x: 1, y: 3
    },{
        x: 1, y: 4
    },{
        x: 1, y: 5
    }];

    food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
    intervalId = setInterval(() => {
        render();
    }, 350);
}

addEventListener('keydown', (e) => {
    // console.log(event.key);
    if (e.key === 'ArrowLeft'){
        direction = 'left';
    }else if (e.key === 'ArrowRight'){
        direction = 'right';
    }else if (e.key === 'ArrowUp'){
        direction = 'up';
    }else if (e.key === 'ArrowDown'){
        direction = 'down';
    }
});

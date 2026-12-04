const gameBoard = document.getElementById("gameBoard");
const context = gameBoard.getContext('2d');
const scoreVal = document.getElementById("scoreVal");

const WIDTH = gameBoard.width;
const HEIGHT = gameBoard.height;
const UNIT = 25;
let foodX;
let foodY;
let xVel=25;
let yVel=0;
let score=0;
let active = true;
let started = false;
let paused = false;

window.addEventListener("keydown",keyPress);
let snake =[
    {x: UNIT * 3, y: 0},
    {x: UNIT * 2, y: 0},
    {x: UNIT, y: 0},
    {x: 0, y:0}
]

startGame();

function startGame(){
    context.fillStyle = "#252D3A";
    context.fillRect(0,0,WIDTH,HEIGHT);
    createFood();
    displayFood()
    drawSnake();
}

function createFood(){
    foodX = Math.floor(Math.random() * (WIDTH /UNIT)) * UNIT;
    foodY = Math.floor(Math.random()* (HEIGHT /UNIT)) * UNIT;
}

function displayFood(){
    context.fillStyle = "#F4A261";
    context.fillRect(foodX,foodY, UNIT, UNIT);
}

function drawSnake(){
    context.fillStyle = "#5B8DEF";
    context.strokeStyle = "#252D3A";
    snake.forEach((snakePart) => {
       
        context.fillRect(snakePart.x,snakePart.y,UNIT,UNIT);
        context.strokeRect(snakePart.x,snakePart.y,UNIT,UNIT);
    })
}

function moveSnake(){
    let head = {x:snake[0].x+xVel,y:snake[0].y+yVel};
    snake.unshift(head);
    if(snake[0].x === foodX && snake[0].y === foodY){
        score += 1;
        scoreVal.textContent = score;
        createFood();
    }else{
        snake.pop();    
    }
    
}

function clearBoard(){
    context.fillStyle = "#252D3A";
    context.fillRect(0,0,WIDTH,HEIGHT);
}

function nextTick(){
    if(active){
        if(paused){
             context.font = "50px Arial";
             context.fillStyle = "white";
             context.textAlign = "center";
             context.fillText("Game Paused",WIDTH/2,HEIGHT/2);
             context.strokeStyle = "black";
             context.lineWidth = 2;
             context.strokeText("Game Paused",WIDTH/2,HEIGHT/2);
             return}
        if (!paused){
            setTimeout(() => {
                 clearBoard();
                 displayFood();
                 moveSnake();
                 drawSnake();
                 checkGameOver();
                 nextTick();
                 },200)}}
    else{{
        clearBoard();
        context.font = "50px Arial";
        context.fillStyle = "white";
        context.textAlign = "center";
        context.fillText("Game Over!!!",WIDTH/2,HEIGHT/2);
    }    
}}
function keyPress(event){
    if(!started){
        started = true;
        nextTick();
    }
    const LEFT=37;
    const UP=38;
    const RIGHT=39;
    const DOWN=40; 
    switch(true){
        case(event.keyCode === LEFT && xVel !== UNIT):
            event.preventDefault();
            xVel = -UNIT;
            yVel =0;
            break;
        case(event.keyCode === UP && yVel !== UNIT):
            event.preventDefault();
            xVel =0;
            yVel = -UNIT;
            break;
        case(event.keyCode === RIGHT && xVel !== -UNIT):
            event.preventDefault();
            xVel= UNIT;
            yVel= 0;
            break;  
        case(event.keyCode === DOWN && yVel !== -UNIT):
            event.preventDefault();
            xVel=0;
            yVel= UNIT;
            break;
        case(event.keyCode === 32 ):
            event.preventDefault();
            paused = !paused;
            if (!paused) {
                nextTick();
            }
            break;
                      
    }
}

function checkGameOver(){
    switch(true){
        case(snake[0].x < 0):
        case(snake[0].x >= WIDTH):
        case(snake[0].y < 0):
        case(snake[0].y >= HEIGHT):{
            active = false;
            break;
        }
    }
}
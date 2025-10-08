const boxes=document.querySelectorAll(".box");
const gameInfo=document.querySelector(".game-info");
const newGameBtn=document.querySelector(".btn");

let currPlayer;
let gameGrid;

const winningPositions=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

// function to initialize the game
function initGame(){
    currPlayer="X";
    gameGrid=["","","","","","","","",""];

    boxes.forEach((box,index)=>{
        box.innerText="";
        // we can also change pointerevents without event by making change on box directly
        boxes[index].style.pointerEvents="all";
        // one more thing missing initialize boxes with css properties again
         box.classList=`box box${index+1}`;
    })
    
    newGameBtn.classList.remove("active");

    gameInfo.textContent=`Current player - ${currPlayer}`;
}

initGame();

function swapTurn(){
    if(currPlayer=="X"){
        currPlayer="O";
    }
    else{
        currPlayer="X";
    }

    gameInfo.innerText=`Current player - ${currPlayer}`;
}

function checkGameOver(){
    let ans="";
    winningPositions.forEach((pos)=>{
        // all 3 boxes are non empty and exactly same in value
        if((gameGrid[pos[0]]!=="" || gameGrid[pos[1]]!=="" || gameGrid[pos[2]]!="")
            && ((gameGrid[pos[0]] === gameGrid[pos[1]]) && (gameGrid[pos[1]] === gameGrid[pos[2]]))){
            
            if(gameGrid[pos[0]]=="X"){
                ans="X";
            }
            else{
                ans="O";
            }

            // disable pointer events
            boxes.forEach((box)=>{
                box.style.pointerEvents="none";
            })

            // now we know who is the winner
            boxes[pos[0]].classList.add("win");
            boxes[pos[1]].classList.add("win");
            boxes[pos[2]].classList.add("win");
        }
        
    });

    if(ans !== ""){
        gameInfo.innerText=`winner player - ${ans}`
        newGameBtn.classList.add("active");
        return ;
    }

    //let's check when there is no winner(tied)
    let fillCount=0;
    gameGrid.forEach((box)=>{
        if(box !== "") fillCount++;
    })

    if(fillCount==9){
        gameInfo.innerText="Game Tie";
        newGameBtn.classList.add("active");
    }

}

function handleClick(index){
    //if clicked box is empty then we do changes
    if(gameGrid[index]===""){
        // make changes in the ui
        boxes[index].innerText=currPlayer;
        gameGrid[index]=currPlayer;
        boxes[index].style.pointerEvents="none";
        swapTurn();
        //chk if anyone has won
        checkGameOver()
    }
}


boxes.forEach((box,index)=>{
    box.addEventListener("click",()=>{
        handleClick(index);
    })
});

newGameBtn.addEventListener("click",initGame);


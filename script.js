let playerOneTurn = true;
let playerTwoTurn = false;
let gameOver = false;

let oneTimeAccess = true;

const drawingSound = new Audio("scribble-6144.mp3");

const squares = document.querySelectorAll(".square");

let interval;
let count = 2;

let squaresDrawn = {
    square1: false,
    square2: false,
    square3: false,
    square4: false,
    square5: false,
    square6: false,
    square7: false,
    square8: false,
    square9: false
}
let squaresDrawnByPlayerOne = {
    square1: false,
    square2: false,
    square3: false,
    square4: false,
    square5: false,
    square6: false,
    square7: false,
    square8: false,
    square9: false
}
let squaresDrawnByPlayerTwo = {
    square1: false,
    square2: false,
    square3: false,
    square4: false,
    square5: false,
    square6: false,
    square7: false,
    square8: false,
    square9: false
}
const playerOneIndexToElement = {
    0: "#square-one-X",
    1: "#square-four-X",
    2: "#square-seven-X",
    3: "#square-two-X",
    4: "#square-five-X",
    5: "#square-eight-X",
    6: "#square-three-X",
    7: "#square-six-X",
    8: "#square-nine-X",
}
const playerTwoIndexToElement = {
    0: "#square-one-O",
    1: "#square-four-O",
    2: "#square-seven-O",
    3: "#square-two-O",
    4: "#square-five-O",
    5: "#square-eight-O",
    6: "#square-three-O",
    7: "#square-six-O",
    8: "#square-nine-O",
}

const indexToSquare = {
    0: "square1", 
    1: "square4",
    2: "square7",
    3: "square2",
    4: "square5",
    5: "square8",
    6: "square3",
    7: "square6",
    8: "square9"
}

squares.forEach((square, index) => {
    square.addEventListener("mouseout", event => {
        event.target.style.cursor = "default";
        event.target.style.transition = "0.25s background-color ease-in-out";
        event.target.style.backgroundColor = "#ffffff"
    });
    square.addEventListener("mouseover", event => {
        if (!squaresDrawn[indexToSquare[index]] && !gameOver) {
            event.target.style.cursor = "pointer";
            event.target.style.transition = "0.25s background-color ease-in-out";
            event.target.style.backgroundColor = "#d2d2d2"
        }
    });
    square.addEventListener("click", event => {
        if (playerOneTurn && !squaresDrawn[indexToSquare[index]] && !gameOver) {
            document.querySelector(playerOneIndexToElement[index]).style.visibility = "visible";
            playerOneTurn = false;
            playerTwoTurn = true;
            squaresDrawn[indexToSquare[index]] = true;
            squaresDrawnByPlayerOne[indexToSquare[index]] = true;
            console.log(`Game is over: ${gameOver} and ${squaresDrawn[indexToSquare[index]]} is not drawn on.`)
        }
        else if (playerTwoTurn && !squaresDrawn[indexToSquare[index]] && !gameOver) {
            document.querySelector(playerTwoIndexToElement[index]).style.visibility = "visible";
            playerTwoTurn = false;
            playerOneTurn = true;
            squaresDrawn[indexToSquare[index]] = true;
            squaresDrawnByPlayerTwo[indexToSquare[index]] = true;
        }

        event.target.style.cursor = "default";
        event.target.style.transition = "0.25s background-color ease-in-out";
        event.target.style.backgroundColor = "#ffffff";
        document.querySelector(".col-1").style.animationPlayState = (squaresDrawnByPlayerOne["square1"] && squaresDrawnByPlayerOne["square4"] && squaresDrawnByPlayerOne["square7"]) || (squaresDrawnByPlayerTwo["square1"] && squaresDrawnByPlayerTwo["square4"] && squaresDrawnByPlayerTwo["square7"]) ? "running" : "paused";
        document.querySelector(".col-2").style.animationPlayState = (squaresDrawnByPlayerOne["square2"] && squaresDrawnByPlayerOne["square5"] && squaresDrawnByPlayerOne["square8"]) || (squaresDrawnByPlayerTwo["square2"] && squaresDrawnByPlayerTwo["square5"] && squaresDrawnByPlayerTwo["square8"]) ? "running" : "paused";
        document.querySelector(".col-3").style.animationPlayState = (squaresDrawnByPlayerOne["square3"] && squaresDrawnByPlayerOne["square6"] && squaresDrawnByPlayerOne["square9"]) || (squaresDrawnByPlayerTwo["square3"] && squaresDrawnByPlayerTwo["square6"] && squaresDrawnByPlayerTwo["square9"]) ? "running" : "paused";
        document.querySelector(".row-1").style.animationPlayState = (squaresDrawnByPlayerOne["square1"] && squaresDrawnByPlayerOne["square2"] && squaresDrawnByPlayerOne["square3"]) || (squaresDrawnByPlayerTwo["square1"] && squaresDrawnByPlayerTwo["square2"] && squaresDrawnByPlayerTwo["square3"]) ? "running" : "paused";
        document.querySelector(".row-2").style.animationPlayState = (squaresDrawnByPlayerOne["square4"] && squaresDrawnByPlayerOne["square5"] && squaresDrawnByPlayerOne["square6"]) || (squaresDrawnByPlayerTwo["square4"] && squaresDrawnByPlayerTwo["square5"] && squaresDrawnByPlayerTwo["square6"]) ? "running" : "paused";
        document.querySelector(".row-3").style.animationPlayState = (squaresDrawnByPlayerOne["square7"] && squaresDrawnByPlayerOne["square8"] && squaresDrawnByPlayerOne["square9"]) || (squaresDrawnByPlayerTwo["square7"] && squaresDrawnByPlayerTwo["square8"] && squaresDrawnByPlayerTwo["square9"]) ? "running" : "paused";
        document.querySelector(".diag-1").style.animationPlayState = (squaresDrawnByPlayerOne["square1"] && squaresDrawnByPlayerOne["square5"] && squaresDrawnByPlayerOne["square9"]) || (squaresDrawnByPlayerTwo["square1"] && squaresDrawnByPlayerTwo["square5"] && squaresDrawnByPlayerTwo["square7"]) ? "running" : "paused";
        document.querySelector(".diag-2").style.animationPlayState = (squaresDrawnByPlayerOne["square3"] && squaresDrawnByPlayerOne["square5"] && squaresDrawnByPlayerOne["square7"]) || (squaresDrawnByPlayerTwo["square3"] && squaresDrawnByPlayerTwo["square5"] && squaresDrawnByPlayerTwo["square9"]) ? "running" : "paused";
        
        document.querySelectorAll(".line").forEach(line => {
            if (line.style.animationPlayState === "running" && oneTimeAccess) {
                drawingSound.play();
                gameOver = true;
                oneTimeAccess = false;
            }
        })
    });
});
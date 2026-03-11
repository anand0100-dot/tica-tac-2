const socket = io();

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");

let mySymbol = "";

for(let i=0;i<9;i++){

const cell = document.createElement("div");
cell.classList.add("cell");
cell.dataset.index = i;

cell.onclick = ()=>{

socket.emit("move", i);

};

boardDiv.appendChild(cell);

}

function joinGame(){

const room = document.getElementById("room").value;

socket.emit("joinRoom", room);

}

socket.on("playerSymbol", symbol=>{

mySymbol = symbol;

statusText.innerText = "You are player " + symbol;

});

socket.on("updateBoard", board=>{

const cells = document.querySelectorAll(".cell");

cells.forEach((cell,i)=>{

cell.innerText = board[i] || "";

});

});

socket.on("gameOver", winner=>{

alert("Winner is " + winner);

});

socket.on("roomFull", ()=>{

alert("Room is full");

});

socket.on("message", msg=>{

statusText.innerText = msg;

});
// WAY 4: Modular Functions (alag-alag kaam ke liye alag functions)

let faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

let p1Die = document.getElementById("p1-die");
let p2Die = document.getElementById("p2-die");
let result = document.getElementById("result");
let rollBtn = document.getElementById("roll-btn");

let rollNumber = () => {
  return Math.floor(Math.random() * 6) + 1;
};

let checkWinner = (p1, p2) => {
  if (p1 > p2) return "Player 1 Wins! (" + p1 + " vs " + p2 + ")";
  if (p2 > p1) return "Player 2 Wins! (" + p1 + " vs " + p2 + ")";
  return "Draw! (" + p1 + " vs " + p2 + ")";
};

let updateUI = (p1, p2) => {
  p1Die.textContent = faces[p1 - 1];
  p2Die.textContent = faces[p2 - 1];
  result.textContent = checkWinner(p1, p2);
};

let playGame = () => {
  let p1 = rollNumber();
  let p2 = rollNumber();
  updateUI(p1, p2);
};

rollBtn.addEventListener("click", playGame);

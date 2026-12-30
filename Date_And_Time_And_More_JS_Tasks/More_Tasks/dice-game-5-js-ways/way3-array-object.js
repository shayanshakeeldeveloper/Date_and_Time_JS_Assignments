// WAY 3: Array / Object Lookup (short aur clean)

let diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

let p1Die = document.getElementById("p1-die");
let p2Die = document.getElementById("p2-die");
let result = document.getElementById("result");
let rollBtn = document.getElementById("roll-btn");

rollBtn.addEventListener("click", () => {
  let p1 = Math.floor(Math.random() * 6);
  let p2 = Math.floor(Math.random() * 6);

  p1Die.textContent = diceFaces[p1];
  p2Die.textContent = diceFaces[p2];

  let score1 = p1 + 1;
  let score2 = p2 + 1;

  result.textContent =
    score1 > score2
      ? "Player 1 Wins! (" + score1 + " vs " + score2 + ")"
      : score2 > score1
      ? "Player 2 Wins! (" + score1 + " vs " + score2 + ")"
      : "Draw! (" + score1 + " vs " + score2 + ")";
});

// WAY 2: switch / case statement ka istemal

let p1Die = document.getElementById("p1-die");
let p2Die = document.getElementById("p2-die");
let result = document.getElementById("result");
let rollBtn = document.getElementById("roll-btn");

let getFaceBySwitch = (num) => {
  switch (num) {
    case 1: return "⚀";
    case 2: return "⚁";
    case 3: return "⚂";
    case 4: return "⚃";
    case 5: return "⚄";
    case 6: return "⚅";
    default: return "⚀";
  }
};

rollBtn.addEventListener("click", () => {
  let p1 = Math.floor(Math.random() * 6) + 1;
  let p2 = Math.floor(Math.random() * 6) + 1;

  p1Die.textContent = getFaceBySwitch(p1);
  p2Die.textContent = getFaceBySwitch(p2);

  if (p1 > p2) {
    result.textContent = "Player 1 Wins! (" + p1 + " vs " + p2 + ")";
  } else if (p2 > p1) {
    result.textContent = "Player 2 Wins! (" + p1 + " vs " + p2 + ")";
  } else {
    result.textContent = "Draw! (" + p1 + " vs " + p2 + ")";
  }
});

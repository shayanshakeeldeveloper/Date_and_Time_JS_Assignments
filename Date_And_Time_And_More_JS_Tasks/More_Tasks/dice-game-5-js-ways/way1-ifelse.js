// WAY 1: Simple if / else if se dice faces aur winner decide karna

let p1Die = document.getElementById("p1-die");
let p2Die = document.getElementById("p2-die");
let result = document.getElementById("result");
let rollBtn = document.getElementById("roll-btn");

rollBtn.addEventListener("click", () => {
  let p1 = Math.floor(Math.random() * 6) + 1;
  let p2 = Math.floor(Math.random() * 6) + 1;

  if (p1 === 1) { p1Die.textContent = "⚀"; }
  else if (p1 === 2) { p1Die.textContent = "⚁"; }
  else if (p1 === 3) { p1Die.textContent = "⚂"; }
  else if (p1 === 4) { p1Die.textContent = "⚃"; }
  else if (p1 === 5) { p1Die.textContent = "⚄"; }
  else { p1Die.textContent = "⚅"; }

  if (p2 === 1) { p2Die.textContent = "⚀"; }
  else if (p2 === 2) { p2Die.textContent = "⚁"; }
  else if (p2 === 3) { p2Die.textContent = "⚂"; }
  else if (p2 === 4) { p2Die.textContent = "⚃"; }
  else if (p2 === 5) { p2Die.textContent = "⚄"; }
  else { p2Die.textContent = "⚅"; }

  if (p1 > p2) {
    result.textContent = "Player 1 Wins! (" + p1 + " vs " + p2 + ")";
  } else if (p2 > p1) {
    result.textContent = "Player 2 Wins! (" + p1 + " vs " + p2 + ")";
  } else {
    result.textContent = "Draw! (" + p1 + " vs " + p2 + ")";
  }
});

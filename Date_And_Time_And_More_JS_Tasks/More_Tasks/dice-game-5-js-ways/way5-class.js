// WAY 5: Object-Oriented Programming (Class & Constructor)

class DiceGame {
  constructor() {
    this.faces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    this.p1Die = document.getElementById("p1-die");
    this.p2Die = document.getElementById("p2-die");
    this.result = document.getElementById("result");
    this.rollBtn = document.getElementById("roll-btn");

    this.rollBtn.addEventListener("click", () => {
      this.play();
    });
  }

  roll() {
    return Math.floor(Math.random() * 6) + 1;
  }

  play() {
    let p1 = this.roll();
    let p2 = this.roll();

    this.p1Die.textContent = this.faces[p1 - 1];
    this.p2Die.textContent = this.faces[p2 - 1];

    if (p1 > p2) {
      this.result.textContent = "Player 1 Wins! (" + p1 + " vs " + p2 + ")";
    } else if (p2 > p1) {
      this.result.textContent = "Player 2 Wins! (" + p1 + " vs " + p2 + ")";
    } else {
      this.result.textContent = "Draw! (" + p1 + " vs " + p2 + ")";
    }
  }
}

let game = new DiceGame();

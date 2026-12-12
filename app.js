// Kept outside the Alpine component so the answer doesn't show up in its
// state in browser dev tools.
let answer = "";

// Decodes one random answer from ANSWER_CODE (see words.js).
function pickAnswer() {
  const start = Math.floor(Math.random() * (ANSWER_CODE.length / 5)) * 5;
  let word = "";
  for (let i = start; i < start + 5; i++) {
    const letter = ANSWER_CODE.charCodeAt(i) - 97 - ((i * 7 + 3) % 26);
    word += String.fromCharCode(97 + ((letter % 26) + 26) % 26);
  }
  return word.toUpperCase();
}

document.addEventListener("alpine:init", () => {
  Alpine.data("wordleGame", () => ({
    init() {
      answer = pickAnswer();
    },

    keys: [
      "Q",
      "W",
      "E",
      "R",
      "T",
      "Y",
      "U",
      "I",
      "O",
      "P",
      "A",
      "S",
      "D",
      "F",
      "G",
      "H",
      "J",
      "K",
      "L",
      "ENTER",
      "Z",
      "X",
      "C",
      "V",
      "B",
      "N",
      "M",
      "<<",
    ],

    guessRows: [
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
    ],

    currentRow: 0,
    currentTile: 0,

    enteredKey(letter) {
      if (letter === "<<") {
        this.deleteLetter(letter);
        return;
      }

      if (letter === "ENTER") {
        const guessWord = this.guessRows[this.currentRow].join("");
        if (guessWord == "" || guessWord.length != 5) {
          return;
        }

        if (!VALID_WORDS.has(guessWord.toLowerCase())) {
          alert("This word doesn't exist");
          return;
        }

        this.enterGuess(guessWord);
        return;
      }

      if (this.currentTile >= 5 || this.currentRow >= 6) {
        return;
      }

      const tile = this.getCurrentTile(this.currentRow, this.currentTile);
      tile.textContent = letter;
      this.setLetter(letter, this.currentRow, this.currentTile);
      this.currentTile++;
    },

    enterGuess(guessWord) {
      this.flipTile(guessWord);
      if (guessWord == answer) {
        setTimeout(() => {
          alert("congratulations! you've guess the word > " + answer);
          document.location.reload();
        }, 100);
      }

      //Flip
      this.flipTile(guessWord);
      this.currentRow++;
      this.currentTile = 0;

      if (this.currentRow == 6) {
        alert("Game Over! the Word is ->" + answer);
        document.location.reload();
      }
    },

    flipTile() {
      const guessWord = this.guessRows[this.currentRow];
      guessWord.forEach((letter, index) => {
        const tile = this.getCurrentTile(this.currentRow, index);
        const keyboard = document.getElementById(letter);
        if (letter == answer[index]) {
          tile.classList.add("bg-green-600");
          keyboard.classList.add("bg-green-600");
        } else if (answer.includes(letter)) {
          tile.classList.add("bg-yellow-600");
          keyboard.classList.add("bg-yellow-600");
        } else {
          tile.classList.add("bg-gray-600");
          keyboard.classList.add("bg-gray-600");
        }
      });
    },

    deleteLetter() {
      if (this.currentTile === 0) {
        return;
      }

      const tile = this.getCurrentTile(this.currentRow, this.currentTile - 1);
      tile.textContent = "";
      this.setLetter("", this.currentRow, this.currentTile - 1);
      this.currentTile--;
    },

    setLetter(letter, row, tile) {
      this.guessRows[row][tile] = letter;
    },

    getCurrentTile(row, tile) {
      return document.getElementById("row-" + row + "-tile-" + tile);
    },

    keyPress() {
      let letter = this.$event.key.toUpperCase();
      if (letter === "BACKSPACE") {
        letter = "<<";
      }

      if (!this.keys.includes(letter)) {
        return;
      }
      this.enteredKey(letter);
    },
  }));
});

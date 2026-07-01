"use strict";

const headerContent = document.querySelector(".headercontent");
const refreshBtn = document.querySelector(".refresh");
const hintField = document.querySelector(".hint");
const randomNumberField = document.querySelector(".randomnumber");
const guessNumberField = document.querySelector("#guess");
const guessBtn = document.querySelector(".hit");
const tryField = document.querySelector(".try");
const highScoreField = document.querySelector(".highscore");
const bodyPage = document.querySelector("body");

let randomNumber = Math.trunc(Math.random() * 99 + 1);

let highScoreNumber = 0;
let guessNumber;
let tryNumber = 0;

guessBtn.addEventListener("click", () => {
    guessNumber = Number(guessNumberField.value);

    tryNumber++;
    tryField.textContent = `Try: ${tryNumber}`;

    if (guessNumber > randomNumber) {
        hintField.textContent = "Too High";
    } else if (guessNumber < randomNumber) {
        hintField.textContent = "Too Low";
    } else {
        hintField.textContent = "Match!";
        headerContent.textContent = "YOU WIN!";
        randomNumberField.textContent = randomNumber;

        bodyPage.style.backgroundColor = "green";
        guessBtn.style.backgroundColor = "green";
        refreshBtn.style.backgroundColor = "green";

        guessBtn.disabled = true;

        if (highScoreNumber === 0 || tryNumber < highScoreNumber) {
            highScoreNumber = tryNumber;
            highScoreField.textContent = `Highscore: ${highScoreNumber}`;
        }
    }
});

refreshBtn.addEventListener("click", () => {
    randomNumber = Math.trunc(Math.random() * 99 + 1);

    tryNumber = 0;

    headerContent.textContent = "Can you guess the number between 1-100?";
    bodyPage.style.backgroundColor = "blueviolet";
    refreshBtn.style.backgroundColor = "blueviolet";
    guessBtn.style.backgroundColor = "blueviolet";

    hintField.textContent = "...";
    randomNumberField.textContent = "?";
    tryField.textContent = `Try: 0`;

    guessNumberField.value = "";

    guessBtn.disabled = false;
});
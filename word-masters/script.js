const keypad = document.querySelectorAll(".box");
const loading = document.querySelector("#status");

let currentIndex = 0;
let rowStart = 0;
let gameOver = false;
let isValidating = false;
let secretWord = "";
const random_word_URL = "https://words.dev-apis.com/word-of-the-day";


async function getDailyWord() {
    try {
        const response = await fetch(random_word_URL);
        let control = response.ok;
        if (!control) {
            throw new Error("problem with the server. Try again later.");
        }

        const data = await response.json();

        secretWord = data.word;
        loading.textContent = "";


    } catch {
        loading.textContent = "Could not load the word. Refresh to try again."
    }

}

async function validateGuess(guess) {

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ word: guess }),
    };

    try {
        const response = await fetch("https://words.dev-apis.com/validate-word", options);

        if (!response.ok) {
            throw new Error("problem with the server. Try again later.");
        }
        const data = await response.json();
        return data.validWord;

    } catch (error) {
        console.error(error);
    }
}

getDailyWord();




document.addEventListener("keydown", async (event) => {

    if (gameOver === true || secretWord === "" || isValidating) {
        return;
    }

    if (event.key === "Backspace") {
        if (currentIndex === rowStart) {
            return;
        }
        currentIndex -= 1;
        keypad[currentIndex].textContent = "";
        return;
    }
    if (event.key === "Enter") {

        if (currentIndex - rowStart !== 5) {
            return;
        }
        let guess = "";


        for (let i = rowStart; i < currentIndex; i++) {
            guess += keypad[i].textContent;
        }
        guess = guess.toLowerCase();

        isValidating = true;
        loading.textContent = "Checking word...";
        const isValid = await validateGuess(guess);
        isValidating = false;

        if (isValid === undefined) {
            loading.textContent = "Could not check the word. Try again.";
            return;
        }

        if (isValid === false) {
            loading.textContent = "Not in word list."
            for (let i = 0; i < guess.length; i++) {
                const box = keypad[rowStart + i];
                box.classList.add("invalid");
                setTimeout(() => box.classList.remove("invalid"), 350);
            }
            return;
        }
        loading.textContent = "";


        let remainingLetters = [];

        for (let i = 0; i < guess.length; i++) {

            if (guess[i] === secretWord[i]) {
                keypad[rowStart + i].classList.add("correct");
            } else {
                remainingLetters.push(secretWord[i]);

            }
        }



        for (let i = 0; i < guess.length; i++) {
            if (keypad[rowStart + i].classList.contains("correct")) {
                continue;
            }
            const matchIndex = remainingLetters.indexOf(guess[i]);
            if (matchIndex === -1) {
                keypad[rowStart + i].classList.add("absent");
            } else {
                keypad[rowStart + i].classList.add("yellow");
                remainingLetters.splice(matchIndex, 1);
            }
        }

        if (guess === secretWord) {
            loading.textContent = "You win!";
            gameOver = true;
            return;
        }

        rowStart = currentIndex;
        if (currentIndex === keypad.length) {
            gameOver = true;
            loading.textContent = "You lost! The right word was: " + secretWord.toUpperCase();
            return;
        }

        return;
    }

    if (currentIndex - rowStart > 4) {
        return;
    }

    if (!/^[a-z]$/i.test(event.key)) {
        return;
    }

    if (currentIndex !== keypad.length) {
        keypad[currentIndex].textContent = event.key;
        currentIndex++;
    }

})
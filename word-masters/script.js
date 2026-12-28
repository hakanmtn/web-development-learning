const keypad = document.querySelectorAll(".box");

let currentIndex = 0;
let rowStart = 0;
let gameOver = false;
const secretWord = "stone";


document.addEventListener("keydown", (event) => {

    if (gameOver === true) {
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
        let remainingLetters = [];

        for (let i = 0; i < guess.length; i++) {

            if (guess[i] === secretWord[i]) {
                keypad[rowStart + i].classList.add("correct");
            }else{
                remainingLetters.push(secretWord[i]);

            }
        }

    

        for(let i = 0; i < guess.length; i++){
            console.log(i, guess[i])
            if(keypad[rowStart + i].classList.contains("correct")){
                continue;
            }
            const matchIndex = remainingLetters.indexOf(guess[i]);
            if(matchIndex === -1){
                keypad[rowStart + i].classList.add("absent");
            }else{
                keypad[rowStart + i].classList.add("yellow");
                remainingLetters.splice(matchIndex,1);
            }
        }

        console.log(remainingLetters);
        if (guess === secretWord) {
            console.log("You win!");
            gameOver = true;
            return;
        }


        console.log(guess);
        rowStart = currentIndex;
        if (currentIndex === keypad.length) {
            gameOver = true;
            console.log("You lost brother! The right word is: " + secretWord);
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
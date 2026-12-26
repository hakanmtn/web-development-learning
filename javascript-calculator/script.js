const display = document.querySelector(".display");
const keypad = document.querySelector(".keypad");

let firstNumber = null;
let pendingOperator = null;
let startNewNumber = false;

keypad.addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (button && button.classList.contains("digit")) {
        if (startNewNumber || display.textContent === "0") {
            display.textContent = button.textContent;
        } else {
            display.textContent += button.textContent;
        }

        startNewNumber = false;
    } else if (button && button.classList.contains("clear")) {
        display.textContent = "0";
        firstNumber = null;
        pendingOperator = null;
        startNewNumber = false;
    } else if (button && button.classList.contains("backspace")) {
        if (startNewNumber) return;
        if (display.textContent.length > 1) {
            display.textContent = display.textContent.slice(0, -1);
        } else {
            display.textContent = "0";
        }
    } else if (button &&
        button.classList.contains("operator") &&
        !button.classList.contains("equals")) {
        if (display.textContent === "Error") return;

        if (pendingOperator !== null && !startNewNumber) {
            const secondNumber = Number(display.textContent);
            const result = calculate(firstNumber, pendingOperator, secondNumber);
            display.textContent = String(result);
        }
        firstNumber = Number(display.textContent);
        pendingOperator = button.textContent;
        startNewNumber = true;

    } else if (button && button.classList.contains("equals")) {

        if (pendingOperator !== null && !startNewNumber) {

            const secondNumber = Number(display.textContent);
            display.textContent = String(calculate(firstNumber, pendingOperator, secondNumber));

            firstNumber = null;
            pendingOperator = null;
            startNewNumber = true;
        }
    }
});

function calculate(left, operator, right) {
    if (operator === "+") {
        return left + right;
    } else if (operator === "−") {
        return left - right;
    } else if (operator === "÷") {
        if (right === 0) {
            return "Error";
        } else {
            return left / right;
        }
    } else if (operator === "×") {
        return left * right;
    }
}
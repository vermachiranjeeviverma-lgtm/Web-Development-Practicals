// Get input values from the webpage
function getNumbers() {
    const first = document.getElementById("number1").value;
    const second = document.getElementById("number2").value;

    if (first === "" || second === "") {
        document.getElementById("result").textContent = "Please enter both numbers.";
        return null;
    }
    return [Number(first), Number(second)];
}

// Separate functions for each calculation
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed.";
    }
    return a / b;
}

// Display the answer on the webpage
function calculate(operation) {
    const numbers = getNumbers();
    if (numbers === null) return;

    const [a, b] = numbers;
    const answer = operation(a, b);
    document.getElementById("result").textContent = "Result: " + answer;
}

// addEventListener handles button clicks
document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("subtract").addEventListener("click", () => calculate(subtract));
document.getElementById("multiply").addEventListener("click", () => calculate(multiply));
document.getElementById("divide").addEventListener("click", () => calculate(divide));

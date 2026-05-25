function calculate(operator) {

    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    let message = document.getElementById("message");
    let resultDisplay = document.getElementById("result");

    message.innerText = "";
    resultDisplay.innerText = "Result:";

    // Validation for empty fields
    if (num1 === "" || num2 === "") {
        message.innerText = "Please enter both numbers.";
        return;
    }

    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    // Validation for invalid numbers
    if (isNaN(num1) || isNaN(num2)) {
        message.innerText = "Invalid numeric input.";
        return;
    }

    // Divide by zero validation
    if (operator === "/" && num2 === 0) {
        message.innerText = "Cannot divide by zero.";
        return;
    }

    let result;

    switch(operator) {
        case "+":
            result = num1 + num2;
            break;

        case "-":
            result = num1 - num2;
            break;

        case "*":
            result = num1 * num2;
            break;

        case "/":
            result = num1 / num2;
            break;

        default:
            message.innerText = "Invalid operation.";
            return;
    }

    resultDisplay.innerText = "Result: " + result;
}
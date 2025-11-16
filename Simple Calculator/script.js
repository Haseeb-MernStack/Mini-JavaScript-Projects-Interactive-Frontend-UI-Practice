function calculate(operation) {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);
    const result = document.getElementById("result");

    if (operation === "add") {
        result.textContent = num1 + num2;
    } else if (operation === "sub") {
        result.textContent = num1 - num2;
    } else if (operation === "mul") {
        result.textContent = num1 * num2;
    } else if (operation === "div") {
        result.textContent = num1 / num2;
    }
}

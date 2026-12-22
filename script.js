// Perform add, subtract, multiply, or divide on two numbers
function calculate(operation) {
  const num1Input = document.getElementById("num1").value.trim();
  const num2Input = document.getElementById("num2").value.trim();
  const resultBox = document.getElementById("resultBox");
  const resultValue = document.getElementById("resultValue");

  // Validate empty inputs
  if (num1Input === "" || num2Input === "") {
    resultBox.classList.add("error");
    resultValue.textContent = "Please enter both numbers.";
    return;
  }

  const num1 = parseFloat(num1Input);
  const num2 = parseFloat(num2Input);
  let result;

  if (operation === "add") {
    result = num1 + num2;
  } else if (operation === "subtract") {
    result = num1 - num2;
  } else if (operation === "multiply") {
    result = num1 * num2;
  } else if (operation === "divide") {
    if (num2 === 0) {
      resultBox.classList.add("error");
      resultValue.textContent = "Cannot divide by zero!";
      return;
    }
    result = num1 / num2;
  } else {
    resultBox.classList.add("error");
    resultValue.textContent = "Unknown operation.";
    return;
  }

  // Format clean result (limit long decimals to 4 places)
  resultBox.classList.remove("error");
  resultValue.textContent = Number.isInteger(result) ? result : result.toFixed(4);
}

// Reset inputs and result display
function clearCalculator() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("resultBox").classList.remove("error");
  document.getElementById("resultValue").textContent = "0";
}

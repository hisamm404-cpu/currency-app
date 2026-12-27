function performConversion() {
  let amountInput = document.getElementById("amountInput");
  let currencySelect = document.getElementById("currencySelect");
  let resultText = document.getElementById("resultText");
  let amount = amountInput.value;

  if (amount === "") {
    resultText.innerHTML = "Please enter a valid amount!";
    resultText.style.color = "red";
    return;
  }

  let rate = Number(currencySelect.value);
  let selectedOption = currencySelect.options[currencySelect.selectedIndex];
  let currencyName = selectedOption.text.split(" ")[0];

  let convertedAmount = amount / rate;

  resultText.innerHTML =
    amount + " EGP = " + convertedAmount.toFixed(2) + " " + currencyName;
  resultText.style.color = "#333";
}

let balance = 5000;

function withdraw() {
  const amountInput = document.getElementById("amount");
  const balanceText = document.getElementById("balance-text");
  const result = document.getElementById("result");
  const amount = Number(amountInput.value);

  if (!Number.isInteger(amount) || amount <= 0) {
    result.textContent = "Please enter a valid positive integer.";
    return;
  }

  if (amount > balance) {
    result.textContent = "Insufficient balance.";
    return;
  }

  let remaining = amount;
  const b100 = Math.floor(remaining / 100); remaining %= 100;
  const b50  = Math.floor(remaining / 50);  remaining %= 50;
  const b20  = Math.floor(remaining / 20);  remaining %= 20;
  const b10  = Math.floor(remaining / 10);  remaining %= 10;
  const b5   = Math.floor(remaining / 5);   remaining %= 5;
  const b1   = remaining;

  balance -= amount;
  balanceText.textContent = balance;

  result.innerHTML =
    `Withdrawn $${amount}. New balance: $${balance}<br>` +
    `100s: ${b100} | 50s: ${b50} | 20s: ${b20} | ` +
    `10s: ${b10} | 5s: ${b5} | 1s: ${b1}`;
}
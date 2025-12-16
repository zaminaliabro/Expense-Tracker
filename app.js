const nameInput = document.getElementById("name");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let total = 0;

// Load saved data on page load
window.addEventListener("DOMContentLoaded", () => {
  expenses.forEach((exp) => addRow(exp.name, exp.amount, false));
  updateTotal();
});

addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  if (nameInput.value === "") alert("Please enter expense name");
  else if (amountInput.value === "") alert("Please enter expense amount");
  else if (amountInput.value <= 0) alert("Please enter a valid expense amount");
  else alert("Expense added successfully");

  const amount = parseFloat(amountInput.value);

  if (!name || isNaN(amount) || amount <= 0) return;

  const expense = { name, amount };
  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  addRow(name, amount, true);

  nameInput.value = "";
  amountInput.value = "";
});

function addRow(name, amount, addToTotal) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${name}</td>
    <td>$${amount.toFixed(2)}</td>
    <td><button class="delete">Delete</button></td>
  `;

  tr.querySelector(".delete").addEventListener("click", () => {
    expenses = expenses.filter(
      (exp) => !(exp.name === name && exp.amount === amount)
    );
    localStorage.setItem("expenses", JSON.stringify(expenses));

    total -= amount;
    updateTotal();
    tr.remove();
  });

  list.appendChild(tr);

  if (addToTotal) {
    total += amount;
    updateTotal();
  }
}

function updateTotal() {
  total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  totalEl.textContent = total.toFixed(2);
}

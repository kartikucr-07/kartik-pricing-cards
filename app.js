const toggleBtn = document.getElementById("toggleBtn");
const amounts = document.querySelectorAll(".amount");
let yearly = false;

toggleBtn.addEventListener("click", function () {
  yearly = !yearly;
  document.body.classList.toggle("yearly", yearly);

  amounts.forEach(function (amount) {
    amount.textContent = yearly ? amount.dataset.yearly : amount.dataset.monthly;
  });
});

document.querySelectorAll(".btn").forEach(function (button) {
  button.addEventListener("click", function () {
    alert(button.textContent + " selected. Billing: " + (yearly ? "Yearly" : "Monthly"));
  });
});

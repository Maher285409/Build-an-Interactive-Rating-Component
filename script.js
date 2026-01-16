
const ratings = document.querySelectorAll(".ratings button");
const submitBtn = document.getElementById("submit");
const firstBox = document.querySelector(".firstbox");
const secondBox = document.querySelector(".secondbox");
const resultText = document.getElementById("result");

let selectedRating = null;
ratings.forEach(button => {
  button.addEventListener("click", () => {
    ratings.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");
    selectedRating = button.textContent;
  });
});

submitBtn.addEventListener("click", () => {
  if (!selectedRating) return;
  firstBox.classList.add("hidden");
  secondBox.classList.remove("hidden");
  resultText.textContent = `You selected ${selectedRating} out of 5`;
});

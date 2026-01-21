
const button = document.getElementById("generate-butt");
const complimentDisplay = document.getElementById("change-comp");

const compliments = [
  "You look amazing today!",
  "Your smile is contagious!",
  "You're doing great!",
  "You have a great sense of humor!",
];

button.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * compliments.length); // pick a random index
  const newCompliment = compliments[randomIndex]; // get the compliment
  complimentDisplay.textContent = newCompliment; // display it in the span
});

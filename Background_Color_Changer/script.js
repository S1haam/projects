// get the button and the span from the html
const button = document.getElementById("change-btn");
const colorCode = document.getElementById("color-code");

// makes a random color in hex format like #a3f2c1
function getRandomColor() {
  const letters = "0123456789abcdef"; // all the possible hex characters
  let color = "#"; // every hex color starts with this

  // loop six times to build a 6-digit color code
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color; // send the finished color back
}

// runs when the button gets clicked
button.addEventListener("click", () => {
  const newColor = getRandomColor(); // make a new random color
  document.body.style.backgroundColor = newColor; // change background
  colorCode.textContent = newColor; // show the new color code on screen
});

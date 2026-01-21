const button = document.getElementById("change-butt");
const randomNumber = document.getElementById("numbers")

function getRandomNumber() {
    return Math.floor(Math.random() * 100) + 1;
}

button.addEventListener("click", () => {
    const newNumber = getRandomNumber();
    randomNumber.textContent = newNumber
});
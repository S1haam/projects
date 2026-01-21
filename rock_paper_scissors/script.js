// get all the buttons and elements from the page
const choices = document.querySelectorAll(".choice");
const resultDiv = document.getElementById("result");
const computerSelection = document.getElementById("computer-selection");
const playerScoreSpan = document.getElementById("player-score");
const restartButton = document.getElementById("restart");

// start the score at zero
let playerScore = 0;

// pick a random choice for the computer
function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}

// check who wins between player and computer
function getWinner(player, computer) {
  if (player === computer) {
    return "it's a tie!";
  }

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    playerScore++;
    playerScoreSpan.textContent = playerScore;
    return "you win!";
  } else {
    return "computer wins!";
  }
}

// run when player clicks one of the buttons
choices.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.getAttribute("data-choice");
    const computerChoice = getComputerChoice();

    computerSelection.textContent = computerChoice;
    const result = getWinner(playerChoice, computerChoice);

    resultDiv.textContent = result;
  });
});

// restart button resets everything
restartButton.addEventListener("click", () => {
  playerScore = 0;
  playerScoreSpan.textContent = "0";
  resultDiv.textContent = "make your move!";
  computerSelection.textContent = "";
});

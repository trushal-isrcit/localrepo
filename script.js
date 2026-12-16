const choices = ["rock", "paper", "scissors"];
const winningMoves = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
};

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
const resultElement = document.querySelector("#result");
const roundDetailsElement = document.querySelector("#round-details");
const choiceButtons = document.querySelectorAll(".choice");
const resetButton = document.querySelector("#reset");

let playerScore = 0;
let computerScore = 0;

function playRound(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result;

    if (playerChoice === computerChoice) {
        result = "It's a tie!";
    } else if (winningMoves[playerChoice] === computerChoice) {
        playerScore += 1;
        result = "You win this round!";
    } else {
        computerScore += 1;
        result = "Computer wins this round!";
    }

    playerScoreElement.textContent = String(playerScore);
    computerScoreElement.textContent = String(computerScore);
    resultElement.textContent = result;
    roundDetailsElement.textContent =
        `You chose ${playerChoice}; the computer chose ${computerChoice}.`;
}

choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
        playRound(button.dataset.choice);
    });
});

resetButton.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreElement.textContent = "0";
    computerScoreElement.textContent = "0";
    resultElement.textContent = "Make your move!";
    roundDetailsElement.textContent = "First to play? Pick one below.";
});


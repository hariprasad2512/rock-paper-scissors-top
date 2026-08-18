console.log("WELCOME TO ROCK PAPER SCISSORS GAME");

function getComputerChoice() {
  let choice = Math.floor(Math.random() * 3);
  if (choice === 0) {
    return "Rock";
  } else if (choice === 1) {
    return "Paper";
  } else {
    return "Scissors";
  }
}

function getHumanChoice() {
  let humanChoice = window.prompt("Enter your Choice: ");
  return humanChoice;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  if (humanChoice == "rock") {
    if (computerChoice == "paper") {
      console.log(
        `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
      );
      humanScore -= 1;
      computerScore += 1;
    } else if (computerChoice == "scissors") {
      console.log(
        `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      );

      humanScore += 1;
      computerScore -= 1;
    } else {
      console.log(`Its a Tie!`);
    }
  } else if (humanChoice == "paper") {
    if (computerChoice == "rock") {
      console.log(
        `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      );

      humanScore += 1;
      computerScore -= 1;
    } else if (computerChoice == "scissors") {
      console.log(
        `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
      );
      humanScore -= 1;
      computerScore += 1;
    } else {
      console.log(`Its a Tie!`);
    }
  } else if (humanChoice == "scissors") {
    if (computerChoice == "paper") {
      console.log(
        `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      );

      humanScore += 1;
      computerScore -= 1;
    } else if (computerChoice == "rock") {
      console.log(
        `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
      );
      humanScore -= 1;
      computerScore += 1;
    } else {
      console.log(`Its a Tie!`);
    }
  }
}

function playGame() {
  for (let i = 0; i <= 5; ++i) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    playRound(humanSelection, computerSelection);
  }

  if (humanScore > computerScore) {
    console.log("Congratulations! You have won the game!");
  } else if (computerScore > humanScore) {
    console.log("You Lose! Better Luck Next Time!");
  } else {
    console.log("Tie! All the Best!");
  }
}

playGame();

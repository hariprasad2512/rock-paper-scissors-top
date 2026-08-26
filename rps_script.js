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
  const resultDisplay = document.createElement('div');
  

  if (humanChoice == "rock") {
    if (computerChoice == "paper") {
      
      displayResult.textContent = `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
      
      humanScore -= 1;
      computerScore += 1;
    } else if (computerChoice == "scissors") {
      
      displayResult.textContent =  `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      

      humanScore += 1;
      computerScore -= 1;
    } else {
      displayResult.textContent =`Its a Tie!`;
    }
  } else if (humanChoice == "paper") {
    if (computerChoice == "rock") {
      
      displayResult.textContent =  `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      

      humanScore += 1;
      computerScore -= 1;
    } else if (computerChoice == "scissors") {
      
      displayResult.textContent =  `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`;
      
      humanScore -= 1;
      computerScore += 1;
    } else {
      displayResult.textContent =`Its a Tie!` ;
    }
  } else if (humanChoice == "scissors") {
    if (computerChoice == "paper") {
      humanScore += 1;
      computerScore -= 1;
       displayResult.textContent = `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`;
      

      
    } else if (computerChoice == "rock") {
      humanScore -= 1;
      computerScore += 1;
      
      displayResult.textContent =  `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`;
      
      
    } else {
      displayResult.textContent =`Its a Tie!`;
    }
  }


  if(humanScore < 0){
    humanScore = 0;
  }
  else if(computerScore <0){
    computerScore = 0;
  }

  if(humanScore == 5){
    document.querySelector('body').removeChild(humanScoreDisplay);
    document.querySelector('body').removeChild(computerScoreDisplay);
    resultDisplay.textContent = `YOU WON THE GAME\n Your Score : ${humanScore} \n Computer Score : ${computerScore}`;

  }else if(computerScore == 5){
    document.querySelector('body').removeChild(humanScoreDisplay);
    document.querySelector('body').removeChild(computerScoreDisplay);
    resultDisplay.textContent = `YOU LOSE THE GAME\n Your Score : ${humanScore} \n Computer Score : ${computerScore}`;
  }
  else{
    document.querySelector('body').appendChild(humanScoreDisplay);
    document.querySelector('body').appendChild(computerScoreDisplay);
  }
  
  humanScoreDisplay.textContent = `YOUR SCORE : ${humanScore}`
computerScoreDisplay.textContent = `COMPUTER SCORE : ${computerScore}`


document.querySelector('body').appendChild(resultDisplay);


}

// function playGame() {
//   for (let i = 0; i <= 5; ++i) {
//     const humanSelection = getHumanChoice();
//     const computerSelection = getComputerChoice();

//     playRound(humanSelection, computerSelection);
//   }

//   if (humanScore > computerScore) {
//     console.log("Congratulations! You have won the game!");
//   } else if (computerScore > humanScore) {
//     console.log("You Lose! Better Luck Next Time!");
//   } else {
//     console.log("Tie! All the Best!");
//   }
// }
/*
Create three buttons, one for each selection. 
Add an event listener to the buttons that call your playRound function with the correct playerSelection 
every time a button is clicked. (you can keep the console.logs for this step).


*/
const rockButton = document.querySelector('.rock');
const paperButton = document.querySelector('.paper');
const scissorsButton = document.querySelector('.scissors');
const displayResult = document.createElement('div');
const humanScoreDisplay = document.createElement('div');

const computerScoreDisplay = document.createElement('div');

rockButton.addEventListener('click', (e) => {
   e.preventDefault();
  
  playerSelection = e.target.textContent;
  playRound(playerSelection, getComputerChoice());
 document.querySelector('body').appendChild(displayResult);
});

paperButton.addEventListener('click', (e) => {
  e.preventDefault();
 
  playerSelection = e.target.textContent;
  playRound(playerSelection, getComputerChoice());
  document.querySelector('body').appendChild(displayResult);
});

scissorsButton.addEventListener('click', (e) => {
  e.preventDefault();
  
  playerSelection = e.target.textContent;
  playRound(playerSelection, getComputerChoice());
  document.querySelector('body').appendChild(displayResult);

  
});


// TODO
// Add a div for displaying results and change all of your console.logs into DOM methods.
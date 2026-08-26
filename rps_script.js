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

// function getHumanChoice() {
//   let humanChoice = window.prompt("Enter your Choice: ");
//   return humanChoice;
// }

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoiceInput, computerChoiceInput) {
  humanChoice = humanChoiceInput.toLowerCase();
  computerChoice = computerChoiceInput.toLowerCase();
  humanChoiceDisplay.textContent = `You have selected : ${humanChoiceInput}`;
  
  computerChoiceDisplay.textContent = `Computer selected : ${computerChoiceInput}`;

  scoreCard.append(humanChoiceDisplay);
  scoreCard.append(computerChoiceDisplay);

  if (humanChoice == "rock") {
    if (computerChoice == "paper") {
      
      displayResult.textContent = `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`,
      
      
      computerScore += 1;
    } else if (computerChoice == "scissors") {
      
      displayResult.textContent =  `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      

      humanScore += 1;
      
    } else {
      displayResult.textContent =`Its a Tie!`;
    }
  } else if (humanChoice == "paper") {
    if (computerChoice == "rock") {
      
      displayResult.textContent =  `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`,
      

      humanScore += 1;
      
    } else if (computerChoice == "scissors") {
      
      displayResult.textContent =  `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`;
      
      
      computerScore += 1;
    } else {
      displayResult.textContent =`Its a Tie!` ;
    }
  } else if (humanChoice == "scissors") {
    if (computerChoice == "paper") {
      humanScore += 1;
     
       displayResult.textContent = `You win! ${humanChoice.toUpperCase()} beats ${computerChoice.toUpperCase()}`;
      

      
    } else if (computerChoice == "rock") {
      
      computerScore += 1;
      
      displayResult.textContent =  `You lose! ${computerChoice.toUpperCase()} beats ${humanChoice.toUpperCase()}`;
      
      
    } else {
      displayResult.textContent =`Its a Tie!`;
    }
  }


  

  if(humanScore == 5){
    scoreCard.removeChild(humanScoreDisplay);
    scoreCard.removeChild(computerScoreDisplay);
    scoreCard.removeChild(humanChoiceDisplay);
    scoreCard.removeChild(computerChoiceDisplay);
    roundResultDisplay.textContent = `YOU WON THE GAME\n Your Score : ${humanScore} \n Computer Score : ${computerScore}`;
    scoreCard.appendChild(roundResultDisplay);
    
    humanScore = 0;
    computerScore = 0;

  }else if(computerScore == 5){
    scoreCard.removeChild(humanScoreDisplay);
    scoreCard.removeChild(computerScoreDisplay);
    scoreCard.removeChild(humanChoiceDisplay);
    scoreCard.removeChild(computerChoiceDisplay);
    
    
    roundResultDisplay.textContent = `YOU LOSE THE GAME\n Your Score : ${humanScore} \n Computer Score : ${computerScore}`;
    scoreCard.appendChild(roundResultDisplay);
    humanScore = 0;
    computerScore = 0;

  }
  else{
    scoreCard.append(displayResult);
    scoreCard.appendChild(humanScoreDisplay);
    scoreCard.appendChild(computerScoreDisplay);
    
  }
  
  humanScoreDisplay.textContent = `YOUR SCORE : ${humanScore}`
  computerScoreDisplay.textContent = `COMPUTER SCORE : ${computerScore}`


  


}


const rockButton = document.querySelector('.rock');
const paperButton = document.querySelector('.paper');
const scissorsButton = document.querySelector('.scissors');
const scoreCard = document.querySelector('.scoreCard')
const displayResult = document.createElement('div');
displayResult.className = 'result';
const roundResultDisplay = document.createElement('div'); // WIn or Lose
  
const humanScoreDisplay = document.createElement('div'); // Your Score
const humanChoiceDisplay = document.createElement('h2');
const computerChoiceDisplay = document.createElement('h2');
const computerScoreDisplay = document.createElement('div'); // Computer Score


rockButton.addEventListener('click', (e) => {
   e.preventDefault();
  
  const playerSelection = e.target.textContent;
  playRound(playerSelection, getComputerChoice());
  
});

paperButton.addEventListener('click', (e) => {
  e.preventDefault();
 
  const playerSelection = e.target.textContent;
  playRound(playerSelection, getComputerChoice());
  
});

scissorsButton.addEventListener('click', (e) => {
  e.preventDefault();
  
  const playerSelection = e.target.textContent;
  playRound(playerSelection, getComputerChoice());
  

  
});

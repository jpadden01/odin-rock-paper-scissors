function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0:
            return "rock";
            break;
        case 1:
            return "paper";
            break;
        case 2:
            return "scissors";
            break;
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, paper, or scissors");
    return choice.toLowerCase().trim();
}

function playbuttons() {
    let humanScore = 0;
    let computerScore = 0;

    let humanChoice;
    let computerChoice;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            draw();
        } else {
            switch (humanChoice) {
                case "rock":
                    if (computerChoice === "paper") {
                        computerWins(humanChoice, computerChoice);
                    } else {
                        humanWins(humanChoice, computerChoice);
                    }
                    break;
                case "paper":
                    if (computerChoice === "scissors") {
                        computerWins(humanChoice, computerChoice);
                    } else {
                        humanWins(humanChoice, computerChoice);
                    }
                    break;
                case "scissors":
                    if (computerChoice === "rock") {
                        computerWins(humanChoice, computerChoice);
                    } else {
                        humanWins(humanChoice, computerChoice);
                    }
                    break;
            }
        }
        humanScoreSpan.textContent = `You: ${humanScore}`;
        computerScoreSpan.textContent = `Computer: ${computerScore}`;
        if (humanScore == 5) {
            outcome.textContent = "Congrats! You win!";
        } else if (computerScore == 5) {
            outcome.textContent = "Too bad... You lose";
        }
    }

    function humanWins(humanChoice, computerChoice) {
        humanScore += 1;
        outcome.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
    }
    function computerWins(humanChoice, computerChoice) {
        computerScore += 1;
        outcome.textContent = `You lose... ${computerChoice} beats ${humanChoice}`;
    }
    function draw() {
        outcome.textContent = 'Draw.';
    }

    let buttons = document.querySelector("#buttons");
    let rockBtn =document.createElement("button");
    let paperBtn =document.createElement("button");
    let scissorsBtn =document.createElement("button");
    rockBtn.textContent = "Rock";
    paperBtn.textContent = "Paper";
    scissorsBtn.textContent = "Scissors";
    buttons.appendChild(rockBtn);
    buttons.appendChild(paperBtn);
    buttons.appendChild(scissorsBtn);

    let humanScoreSpan = document.querySelector("#score-human");
    let computerScoreSpan = document.querySelector("#score-computer");
    humanScoreSpan.textContent = `You: ${humanScore}`;
    computerScoreSpan.textContent = `Computer: ${computerScore}`;

    let outcome = document.querySelector("#outcome");

    rockBtn.addEventListener("click", () => {
        playRound("rock", getComputerChoice())
    });
    paperBtn.addEventListener("click", () => {
        playRound("paper", getComputerChoice())
    });
    scissorsBtn.addEventListener("click", () => {
        playRound("scissors", getComputerChoice())
    });
    
    /* for (let i = 0; i < 5; i++) {
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    } */

    /* if (humanScore > computerScore) {
        console.log(`Congrats! You win ${humanScore} - ${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`Too bad... You lose ${computerScore} - ${humanScore}`);
    } else {
        console.log(`Draw. The score was ${humanScore} - ${computerScore}`);
    } */
}

playbuttons();
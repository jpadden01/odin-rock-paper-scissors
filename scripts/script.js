const CHOICES = ["rock", "paper", "scissors"]

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    return CHOICES[choice];
}

function playbuttons() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanScore >= 5 || computerScore >= 5) {
            return;
        }
        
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

    let buttons = document.querySelector(".buttons");
    for (let i = 0; i < CHOICES.length; i++) {
        let btn = document.createElement("button");
        buttons.appendChild(btn);
        btn.textContent = CHOICES[i];
        btn.addEventListener("click", () => {
            playRound(CHOICES[i], getComputerChoice());
        })
    }

    let humanScoreSpan = document.querySelector(".score-human");
    let computerScoreSpan = document.querySelector(".score-computer");
    humanScoreSpan.textContent = `You: ${humanScore}`;
    computerScoreSpan.textContent = `Computer: ${computerScore}`;

    let outcome = document.querySelector(".outcome-text");
}

playbuttons();
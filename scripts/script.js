const CHOICES = ["rock", "paper", "scissors"]

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    return CHOICES[choice];
}

function playbuttons() {
    let humanScore = 0;
    let computerScore = 0;
    let humanScoreSpan = document.querySelector(".score-human");
    let computerScoreSpan = document.querySelector(".score-computer");
    let outcome = document.querySelector(".outcome-text");

    makeButtons();
    displayScore();

    function makeButtons() {
        let buttons = document.querySelector(".buttons");
        while (buttons.firstChild) {
            buttons.removeChild(buttons.lastChild);
        }
        for (let i = 0; i < CHOICES.length; i++) {
            let btn = document.createElement("button");
            buttons.appendChild(btn);
            btn.textContent = CHOICES[i];
            btn.addEventListener("click", () => {
                playRound(CHOICES[i], getComputerChoice());
            })
        }
    }
    function displayScore() {
        humanScoreSpan.textContent = `You: ${humanScore}`;
        computerScoreSpan.textContent = `Computer: ${computerScore}`;
    }
    function updateScore(humanChoice, computerChoice, winner="draw") {
        switch (winner) {
            case "human":
                humanScore += 1;
                outcome.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
                break;
            case "computer":
                computerScore += 1;
                outcome.textContent = `You lose... ${computerChoice} beats ${humanChoice}`;
                break;
            case "draw":
                outcome.textContent = `Draw.`;
                break;
        }
    }
    function playRound(humanChoice, computerChoice) {
        if (humanScore == 5 || computerScore == 5) {
            return;
        }
        
        let winner;
        if (humanChoice === computerChoice) {
            winner = "draw";
        } else {
            switch (humanChoice) {
                case "rock":
                    if (computerChoice === "paper") {
                        winner = "computer";
                    } else {
                        winner = "human";
                    }
                    break;
                case "paper":
                    if (computerChoice === "scissors") {
                        winner = "computer";
                    } else {
                        winner = "human";
                    }
                    break;
                case "scissors":
                    if (computerChoice === "rock") {
                        winner = "computer";
                    } else {
                        winner = "human";
                    }
                    break;
            }
        }
        
        updateScore(humanChoice, computerChoice, winner);
        displayScore();
        if (humanScore == 5 || computerScore == 5) {
            finishGame();
        }
    }

    function finishGame() {
        let winner = document.createElement("div");
        outcome.appendChild(winner)
        if (humanScore > computerScore) {
            winner.textContent = "Congrats! You win!";
        } else {
            winner.textContent = "Too bad... You lose";
        }

        let playBtn = document.createElement("button");
        outcome.appendChild(playBtn);
        playBtn.textContent = "Play Again";
        playBtn.addEventListener("click", () => {
            outcome.textContent = "";
            winner.remove();
            playBtn.remove();
            playbuttons();
        });
    }
}

playbuttons();
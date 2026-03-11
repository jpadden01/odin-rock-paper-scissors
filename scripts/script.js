function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);
    switch (choice) {
        case 0:
            return "rock"
            break;
        case 1:
            return "paper"
            break;
        case 2:
            return "scissors"
            break;
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, paper, or scissors")
    return choice.toLowerCase().trim()
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    let humanChoice;
    let computerChoice;

    function playRound(humanChoice, computerChoice) {
        let winner;

        switch (humanChoice) {
            case "rock":
                switch (computerChoice) {
                    case "rock":
                        winner = "draw";
                        break;
                    case "paper":
                        winner = "computer";
                        break;
                    case "scissors":
                        winner = "player";
                        break;
                }
                break;
            case "paper":
                switch (computerChoice) {
                    case "rock":
                        winner = "player";
                        break;
                    case "paper":
                        winner = "draw";
                        break;
                    case "scissors":
                        winner = "computer";
                        break;
                }
                break;
            case "scissors":
                switch (computerChoice) {
                    case "rock":
                        winner = "computer";
                        break;
                    case "paper":
                        winner = "player";
                        break;
                    case "scissors":
                        winner = "draw";
                        break;
                }
                break;
        }

        switch (winner) {
            case "player":
                humanScore += 1;
                console.log(`You win! ${humanChoice} beats ${computerChoice}`);
                break;
            case "computer":
                computerScore += 1;
                console.log(`You lose... ${computerChoice} beats ${humanChoice}`);
                break;
            case "draw":
                console.log(`Draw.`)
                break;
        }
    }
    
    for (let i = 0; i < 5; i++) {
        humanChoice = getHumanChoice();
        computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    if (humanScore > computerScore) {
        console.log(`Congrats! You win ${humanScore} - ${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`Too bad... You lose ${computerScore} - ${humanScore}`);
    } else {
        console.log(`Draw. The score was ${humanScore} - ${computerScore}`);
    }
}

playGame();
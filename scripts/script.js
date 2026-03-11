let humanScore = 0;
let compputerScore = 0;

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
let humanScore = computerScore = 0;

function getComputerChoice() {
    let num = Math.random();
    if (num < 1/3) {
        return "scissors";
    } else if (num < 2/3) {
        return "paper";
    } else {
        return "stone";
    }
}

function getHumanChoice() {
    const choice = prompt("Scissors, Paper or Stone?");
    return choice;
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    let result = "";
    switch(humanChoice) {
        case "scissors":
            switch(computerChoice) {
                case "scissors":
                    result = "Tie! Scissors can't cut Scissors...";
                    break;
                case "paper":
                    result = "You Win! Ssshhnnk!";
                    humanScore++;
                    break;
                case "stone":
                    result = "You Lose! Bomphh!";
                    computerScore++;
                    break;
            }
            break;
        case "paper":
            switch(computerChoice) {
                case "paper":
                    result = "Tie! Paper can't wrap Paper...";
                    break;
                case "stone":
                    result = "You Win! Crrrkkk!";
                    humanScore++;
                    break;
                case "scissors":
                    result = "You Lose! Ssshhnnk!";
                    computerScore++;
                    break;
            }
            break;
        case "stone":
            switch(computerChoice) {
                case "stone":
                    result = "Tie! Stone can't hit Stone...";
                    break;
                case "scissors":
                    result = "You Win! Bomphh!";
                    humanScore++;
                    break;
                case "paper":
                    result = "You Lose! Crrrkkk!";
                    computerScore++;
                    break;
            }
            break;
    }
    console.log(result);
}

function playGame(numberOfRounds) {
    for (let i = 0; i < numberOfRounds; i++) {
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
        console.log(`${humanScore} : ${computerScore}`);
    }
}

playGame(5);
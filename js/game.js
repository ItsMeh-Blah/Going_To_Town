const $$ = (sel) => document.querySelector(sel);

const elRollBtn = $$("#rollBtn");
const elLeaveBtn = $$("#leaveBtn");
const elPlayAgainBtn = $$("#playAgainBtn")
const elStartBtn = $$("#startBtn")

const elRounds = $$("#rounds")
const elRoundsMsg = $$("#roundsMsg")


const elOutput = $$("#gameOutput")
const elDiceImages = $$("#diceImages")

const elPName = $$("#pName");
const elPUsername = $$("#pUsername");
const elPPhone = $$("#pPhone");
const elPCity = $$("#pCity");
const elPEmail = $$("#pEmail");

const elPLastVisit = $$("#pLastVisit");
const elPPreviousScore = $$("#pPreviousScore");
const elChangeCredentials = $$("#changeCredentials");

const elWeatherAnimation = $$("#weatherAnimation");
const elAnimationFrame = $$("#animationFrame");

const firstName = localStorage.getItem("firstName");
const lastName = localStorage.getItem("lastName");
const username = localStorage.getItem("username");
const phoneNumber = localStorage.getItem("phoneNumber");
const city = localStorage.getItem("city");
const email = localStorage.getItem("email");
const lastVisit = localStorage.getItem("lastVisit");
const previousScore = localStorage.getItem("previousScore");

elPName.textContent = `Player: ${firstName} ${lastName}`;
elPUsername.textContent = `Username: ${username}`;
elPPhone.textContent = `Phone Number: ${phoneNumber}`
elPCity.textContent = `City: ${city}`
elPEmail.textContent = `Email: ${email}`
elPLastVisit.textContent = `Your last visit was: ${lastVisit}`;
elPPreviousScore.textContent = `Your previous score was ${previousScore ?? 0}`
elChangeCredentials.textContent = `Not ${firstName} ${lastName}? Change your credentials`;

localStorage.setItem("lastVisit", new Date().toLocaleString());

let game;
let currentRound = 1;
let animationInterval;

showDefaultDice();

class Player {
    #firstName;
    #lastName;
    #userName;
    #phoneNumber;
    #city;
    #emailAddress;
    #score;

    constructor(firstName, lastName, userName, phoneNumber, city, emailAddress, score = 0) {
        this.#firstName = firstName;
        this.#lastName = lastName;
        this.#userName = userName;
        this.#phoneNumber = phoneNumber;
        this.#city = city;
        this.#emailAddress = emailAddress;
        this.#score = score;
    }
    get firstName() {
        return this.#firstName;
    }
    set firstName(f) {
        this.#firstName = f;
    }
    get lastName() {
        return this.#lastName;
    }
    set lastName(l) {
        this.#lastName = l;
    }
    get userName() {
        return this.#userName;
    }
    set userName(u) {
        this.#userName = u;
    }
    get phoneNumber() {
        return this.#phoneNumber;
    }
    set phoneNumber(p) {
        this.#phoneNumber = p;
    }
    get city() {
        return this.#city;
    }
    set city(c) {
        this.#city = c;
    }
    get emailAddress() {
        return this.#emailAddress;
    }
    set emailAddress(e) {
        this.#emailAddress = e
    }
    get score() {
        return this.#score;
    }
    set score(s) {
        this.#score = s;
    }

    toString() {
        return `${this.firstName} ${this.lastName} Score: ${this.score}`;
    }

    addPoints(points) {
        this.score += points;
    }
}

class Dice {
    rollDice(numDice) {
        const rolls = [];


        for (let i = 0; i < numDice; i++) {

            const die = Math.floor(Math.random() * 6) + 1;

            rolls.push(die);
        }
        return rolls;
    }
}

class Game {
    #numOfRounds;

    constructor(player, computer, numOfRounds) {
        this.player = player;
        this.computer = computer;
        this.dice = new Dice();
        this.numOfRounds = numOfRounds;
    }

    get numOfRounds() {
        return this.#numOfRounds;
    } set numOfRounds(rounds) {
        if (rounds > 11 || rounds <= 0) {
            this.#numOfRounds = 1;
        } else {

            this.#numOfRounds = rounds;
        }
    }

    takeTurn(player) {
        let total = 0;

        let rolls = this.dice.rollDice(3);
        const highest1 = Math.max(...rolls);
        total += highest1;

        rolls = this.dice.rollDice(2);
        const highest2 = Math.max(...rolls)
        total += highest2;

        rolls = this.dice.rollDice(1);
        const finalRoll = rolls[0];
        total += finalRoll;

        player.addPoints(total);

        return [total, highest1, highest2, finalRoll];
    }
    winner() {
        if (this.player.score > this.computer.score) {
            return `${this.player.firstName} ${this.player.lastName} wins!`
        } else if (this.player.score < this.computer.score) {
            return `Sorry you lose.`
        } else
            return `It's a tie.`
    }

    start() {

        for (let i = 1; i <= this.numOfRounds; i++) {

            this.takeTurn(this.player);
            this.takeTurn(this.computer);
        }

        return this.winner();


    }

    newGame(playAgain = true, defaultRounds = 1) {
        if (playAgain === true) {
            return this.resetGame(defaultRounds);
        } else {
            return `Thank you for playing!`
        }

    }

    resetGame(defaultRounds = 1) {
        this.player.score = 0;
        this.computer.score = 0;
        this.numOfRounds = defaultRounds;
    }
}

function validRounds() {
    let pattern = RegExp("^\\d+$");
    return pattern.test(elRounds.value);
}

function parseIntRounds() {
    if (!validRounds()) {
        return false;
    } else {
        let numR = parseInt(elRounds.value.trim());
        return numR >= 1 && numR <= 11
    }
}

function checkRounds() {
    if (elRounds.value === "") {
        elRoundsMsg.textContent = "Please enter the number of rounds, between 1 and 11, you would like to play.";
        elRoundsMsg.style.color = "red";
        return false;
    } else if (!validRounds()) {
        elRoundsMsg.textContent = "Must enter a number.";
        elRoundsMsg.style.color = "red"
        return false;
    } else if (!parseIntRounds()) {
        elRoundsMsg.textContent = "Number must be between 1 and 11."
        elRoundsMsg.style.color = "red";
        return false;
    } else {
        elRoundsMsg.textContent = "";
        return true;
    }
}

elStartBtn.addEventListener("click", function () {

    if (!checkRounds()) return;

    const player = new Player(
        localStorage.getItem("firstName"),
        localStorage.getItem("lastName"),
        localStorage.getItem("username"),
        localStorage.getItem("phoneNumber"),
        localStorage.getItem("city"),
        localStorage.getItem("email")
    );

    const computer = new Player(
        "Computer",
        " ",
        " ",
        "",
        "",
        ""
    );

    const rounds = parseInt(elRounds.value.trim());

    game = new Game(player, computer, rounds);
    currentRound = 1;

    elOutput.textContent = "";
    let p = document.createElement("p");
    let txt = document.createTextNode("Click to Roll Dice!")
    p.appendChild(txt)
    elOutput.appendChild(p)
});

elRollBtn.addEventListener("click", function () {
    if (!game) {
        elOutput.textContent = "Select number of rounds and press 'Start' to begin game";
        return;
    }

    if (currentRound > game.numOfRounds) {
        return;
    }

    const playerTurn = game.takeTurn(game.player);
    const computerTurn = game.takeTurn(game.computer);

    const playerTurnScore = playerTurn[0];
    const computerTurnScore = computerTurn[0];

    elDiceImages.replaceChildren();

    displayDice(playerTurn.slice(1), "Player Dice");
    displayDice(computerTurn.slice(1), "Computer Dice");

    elOutput.replaceChildren();

    const roundP = document.createElement("p");
    roundP.textContent = `Round: ${currentRound}`;
    roundP.style.fontWeight = "bold"

    const rollP = document.createElement("p");
    rollP.textContent = `Player rolled: ${playerTurnScore} | Computer rolled: ${computerTurnScore}`;

    const scoreP = document.createElement("p");
    scoreP.textContent = `Player Score: ${game.player.score} | Computer Score: ${game.computer.score}`;

    elOutput.appendChild(roundP);
    elOutput.appendChild(rollP);
    elOutput.appendChild(scoreP);


    currentRound++;

    if (currentRound > game.numOfRounds) {
        localStorage.setItem("previousScore", game.player.score);

        elOutput.replaceChildren();
        const thanksP = document.createElement("p");
        thanksP.textContent = `Thank you for playing!`
        thanksP.style.fontWeight = "bold";

        const finalRollP = document.createElement("p");
        finalRollP.textContent = `Player rolled: ${playerTurnScore} | Computer rolled: ${computerTurnScore}`

        const finalScoreP = document.createElement("p");
        finalScoreP.textContent = `Final Score: Player: ${game.player.score} Computer: ${game.computer.score}`

        const winnerP = document.createElement("p");
        const result = game.winner();
        winnerP.textContent = result;

        if (game.player.score > game.computer.score) {
            playSunAnimation();
        } else if (game.player.score < game.computer.score) {
            playRainAnimation();
        } else if (game.player.score === game.computer.score) {
            playRainbowAnimation();
        } else {
            stopAnimation();
        }

        elOutput.appendChild(thanksP)
        elOutput.appendChild(finalRollP)
        elOutput.appendChild(finalScoreP)
        elOutput.appendChild(winnerP)
    }
});

elLeaveBtn.addEventListener("click", function () {
    if (!game) {
        elOutput.textContent = "Game hasn't started yet.";
        return;
    }
    elOutput.textContent = `
    Thank you for playing!
    
    Final Scores:
    Player: ${game.player.score}
    Computer: ${game.computer.score}
    
    ${game.winner()}`
});

elPlayAgainBtn.addEventListener("click", function () {
    if (!game) {
        return;
    }

    currentRound = 1;
    stopAnimation();
    elDiceImages.replaceChildren();
    elOutput.textContent = "New game started! Enter number of rounds and press Start Game.";
    elRounds.value = "";
    game = null;
});

function showDefaultDice() {
    elDiceImages.replaceChildren();

    displayDice([1, 1, 1], "Player Dice");
    displayDice([1, 1, 1], "Computer Dice");
}

function displayDice(rolls, label) {
    const container = document.createElement("div");

    const title = document.createElement("p")
    title.textContent = label;
    container.appendChild(title);

    rolls.forEach(num => {
        const img = document.createElement("img");

        img.src = `./images/die/die_${num}.png`;
        img.alt = `Die ${num}`;
        container.appendChild(img);
    });
    elDiceImages.appendChild(container);
}

elChangeCredentials.addEventListener("click", function () {

    localStorage.removeItem("firstName");
    localStorage.removeItem("lastName");
    localStorage.removeItem("username");
    localStorage.removeItem("phoneNumber");
    localStorage.removeItem("city");
    localStorage.removeItem("email");
    localStorage.removeItem("lastVisit");
    localStorage.removeItem("previousScore");

    location.href = "intro.html";
})

function playSunAnimation() {
    clearInterval(animationInterval);

    const frames = [
        "./images/sun/sun1.png",
        "./images/sun/sun2.png"
    ];

    let index = 0;

    elWeatherAnimation.style.display = "block";
    elAnimationFrame.src = frames[index];
    animationInterval = setInterval(() => {
        index++;
        if (index >= frames.length) {
            index = 0;
        }
        elAnimationFrame.src = frames[index];
    }, 200)
}

function playRainAnimation() {

    clearInterval(animationInterval);

    const frames = [
        "./images/rain/rain1.png",
        "./images/rain/rain2.png"
    ];

    let index = 0;

    elWeatherAnimation.style.display = "block";
    elAnimationFrame.src = frames[index];
    animationInterval = setInterval(() => {
        index++;
        if (index >= frames.length) {
            index = 0;
        }
        elAnimationFrame.src = frames[index];
    }, 200);
}

function playRainbowAnimation() {

    clearInterval(animationInterval);

    const frames = [
        "./images/rainbow/rainbow2.png",
        "./images/rainbow/rainbow3.png",
        "./images/rainbow/rainbow4.png"
    ];

    let index = 0;
    elWeatherAnimation.style.display = "block";
    elAnimationFrame.src = frames[index];
    animationInterval = setInterval(() => {
        index++;
        if (index >= frames.length) {
            index = 0;
        }
        elAnimationFrame.src = frames[index];
    }, 200);
}

function stopAnimation() {
    clearInterval(animationInterval);
    elWeatherAnimation.style.display = "none";
}
































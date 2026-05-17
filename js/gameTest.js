/*This is where you will create all your test cases.*/

//You need to test every function and all possible valid and invalid returns.  You need to creat test data that will exercise all the conditions. 
// You need to create test varibales and/or arrays that you will pass to the functions. YOu also need to create expected result variables/arrays that you will validate against
//the calls to each function.

//In the test cases, use what ever consloe methods you like (.error, .log, .table) to ensure the functions are returning what is expeted, I should be able to look at the console and see that each condition has successfully run and that all relevant values are set as expected for each condition.
//You also wan to test the creation (constructor) of all the classes(Dice, Player, and Game).  You nee specific test data to do that.

//You actual game.js CANNOT be logging any information to the console, only your test script creates output.
(function () {
    const p1 = new Player("Megan", "McGuirl", "memcguirl", "819-918-8918", "Gatineau", "memcg@email.com");
    const c1 = new Player("Computer", "Computer", "computer", "555-555-5555", "Town", "xya@xyz");
    const dice = new Dice();
    const game = new Game(p1, c1, 5);

    dice.numOfDice = 3

    console.log(`Player One: ${p1}`)

    //Test case 1: Ensure new player score sets to 0
    if (p1.score === 0) {
        console.log(`Test case 1 Passed: Score set correctly`);
    } else
        console.assert(p1.score === 0, `Test case 1 Failed: expected score of 0 but got ${p1.score}`);

    //Test case 2: Method rollDice rolls three dice
    const result = dice.rollDice(3);

    if (result.length === 3) {
        console.log(`Test case 2 Passed: three dice rolled`);
    } else {
        console.error(`Test case 2 Failed: three dice did not roll`);
    }

    //Test case 3: Ensure numOfRounds sets to 1
    if (game.numOfRounds === 5) {
        console.log(`Test case 3 Passed: numOfRounds set correctly`);
    } else {
        console.assert(game.numOfRounds === 5, `Test case 3 Failed: expected number of rounds to be 5 got ${game.numOfRounds}`)
    }

    //Test case 4: Ensure number of rounds cannot exceed 10
    game.numOfRounds = 15
    if (game.numOfRounds === 1) {
        console.log(`Test case 4 Passed: Number of rounds cannot exceed 10`);
    } else {
        console.error(`Test case 4 Failed: Number of rounds cannot exceed 10`);
    }

    //Test case 5: Ensure number of rounds cannot be 0
    game.numOfRounds = 0
    if (game.numOfRounds === 1) {
        console.log(`Test case 5 Passed: Number of rounds cannot be 0`);
    } else {
        console.error(`Test case 5 Failed: Number of rounds cannot be 0`);
    }

    //Test case 6: Ensure number of rounds cannot be negative
    game.numOfRounds = -5
    if (game.numOfRounds === 1) {
        console.log(`Test case 6 Passed: Number of rounds cannot be negative`);
    } else {
        console.error(`Test case 6 Failed: Number of rounds cannot be negative`);
    }

    // Test case 7: Ensure method takeTurn returns total 15
    let roll = 0;
    const originalDiceRoll = game.dice.rollDice;

    game.dice.rollDice = function () {
        roll++;

        if (roll === 1) return [1, 3, 5];
        if (roll === 2) return [2, 4];
        if (roll === 3) return [6];

        return[1];
    }
    if (game.takeTurn(p1) === 15) {
        console.log(`Test case 7 Passed: total 15 was returned`);
    } else {
        console.error(`Test case 7 Failed: total 15 was not returned`);
    }

    //Test case 8: Ensure method score accumulates 20 points
    p1.score = 0;
    p1.addPoints(15);
    p1.addPoints(5);
    if (p1.score === 20) {
        console.log(`Test case 8 Passed: score accumulated 20 points`);
    } else {
        console.error(`Test case 8 Failed: score did not accumulate 20 points`);
    }

    //Test case 9: Ensure method winner chooses Player as winner
    p1.score = 30;
    c1.score = 20;
    if (game.winner() === "Megan McGuirl wins!") {
        console.log(`Test case 9 Passed: Player is winner`);
    } else {
        console.error(`Test case 9 Failed: Player was not winner`);
    }

    //Test case 10: Ensure method winner chooses Computer as winner
    p1.score = 20;
    c1.score = 30;
    if (game.winner() === "Sorry you lose.") {
        console.log(`Test case 10 Passed: Computer was winner`);
    } else {
        console.error(`Test case 10 Failed: Computer was not winner`);
    }

    //Test case 11: Ensure method winner choses tie 
    p1.score = 20;
    c1.score = 20;
    if (game.winner() === "It's a tie.") {
        console.log(`Test case 11 Passed: Winner was tie`);
    } else {
        console.error(`Test case 11 Failed: Winner was not tie`);
    }

    //Test case 12: Ensure method resetGame resets p1 and c1 scores
    p1.score = 30;
    c1.score = 20;
    game.resetGame();
    if (p1.score === 0 && c1.score === 0) {
        console.log(`Test case 12 Passed: scores were reset`);
    } else {
        console.error(`Test case 12 Failed: scores were not reset`);
    }

    //Test case 13: Ensure method resetGame resets number of rounds to 1
    game.numOfRounds = 3;
    game.resetGame();
    if (game.numOfRounds === 1) {
        console.log(`Test case 13 Passed: number of rounds was reset`);
    } else {
        console.error(`Test case 13 Failed: number of rounds was not reset`);
    }

    //Test case 14: Ensure method newGame resets p1, c1, and numOfRounds if true
    p1.score = 30;
    c1.score = 20;
    game.numOfRounds = 3;
    game.newGame(true, 1);

    if (p1.score === 0 && c1.score === 0 && game.numOfRounds === 1) {
        console.log(`Test case 14 Passed: New game reset scores and number of rounds`);
    } else {
        console.error(`Test case 14 Failed: New game did not reset scores and number of rounds`);
    }
    //Test case 15: Ensure the whole games runs properly and a winner is selected
    p1.score = 0;
    c1.score = 0;
    game.numOfRounds = 5;

    const runGame = game.start();

    const scoreChanges = (p1.score > 0 || c1.score > 0);

    const validResult =
        runGame === `${p1.firstName} ${p1.lastName} wins!` || runGame === `Sorry you lose.` || runGame === `It's a tie.`

    if (scoreChanges && validResult) {
        console.log(`Test case 15 Passed: Game runs and winner is declared`);
    } else {
        console.log(`Test case 15 Failed: Game did not run properly`)
    }
})();

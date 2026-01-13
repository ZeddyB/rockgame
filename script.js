let userScore = 0;
let computerScore = 0;
let round = 1;

// LOGIN FUNCTION (called from HTML)
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Please fill in both fields");
        return;
    }

    document.getElementById("loginSection").style.display = "none";
    document.getElementById("gameSection").style.display = "block";
    document.getElementById("playerName").innerText = user;
}

// MAIN GAME FUNCTION
function playGame(userChoice) {
    const choices = ["Rock", "Paper", "Scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    document.getElementById("userChoice").innerText =
        "You chose: " + userChoice;
    document.getElementById("computerChoice").innerText =
        "Computer chose: " + computerChoice;

    let winner = "";

    if (userChoice === computerChoice) {
        winner = "Draw";
    } else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {
        winner = "You Win!";
        userScore++;
    } else {
        winner = "Computer Wins!";
        computerScore++;
    }

    document.getElementById("winner").innerText = winner;
    document.getElementById("userScore").innerText = userScore;
    document.getElementById("computerScore").innerText = computerScore;

    addHistory(userChoice, computerChoice, winner);
}

// ADD GAME HISTORY TO TABLE
function addHistory(userChoice, computerChoice, winner) {
    let table = document.getElementById("history");
    let row = table.insertRow();

    row.insertCell(0).innerText = round;
    row.insertCell(1).innerText = userChoice;
    row.insertCell(2).innerText = computerChoice;
    row.insertCell(3).innerText = winner;

    round++;
}

// RESET GAME
function resetGame() {
    userScore = 0;
    computerScore = 0;
    round = 1;

    document.getElementById("userScore").innerText = 0;
    document.getElementById("computerScore").innerText = 0;
    document.getElementById("winner").innerText = "";
    document.getElementById("userChoice").innerText = "";
    document.getElementById("computerChoice").innerText = "";

    // Clear table except header
    let table = document.getElementById("history");
    while (table.rows.length > 1) {
        table.deleteRow(1);
    }
}
function logout() {
    // Reset game data
    resetGame();

    // Clear login fields
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    // Switch sections
    document.getElementById("gameSection").style.display = "none";
    document.getElementById("loginSection").style.display = "flex";
}

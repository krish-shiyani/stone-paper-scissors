const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const playerHand = document.getElementById('player-hand');
const computerHand = document.getElementById('computer-hand');
const gameMessage = document.getElementById('game-message');
const buttons = document.querySelectorAll('.choice-btn');

let pScore = 0;
let cScore = 0;

const emojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

buttons.forEach(button => {
    button.addEventListener('click', function() {
        const playerChoice = this.dataset.choice;
        
        // Generate random computer choice
        const computerOptions = ['rock', 'paper', 'scissors'];
        const computerChoice = computerOptions[Math.floor(Math.random() * 3)];

        // Reset hands back to default Rock position for the animation duration
        playerHand.textContent = '✊';
        computerHand.textContent = '✊';
        gameMessage.textContent = 'Thinking...';

        // Add the shaking animation classes
        playerHand.classList.add('shakePlayer');
        computerHand.classList.add('shakeComputer');

        // Disable buttons temporarily during animation to prevent spam clicks
        buttons.forEach(btn => btn.style.pointerEvents = 'none');

        // Wait for animation to finish (0.5s * 3 repeats = 1500ms)
        setTimeout(() => {
            // Remove animation classes
            playerHand.classList.remove('shakePlayer');
            computerHand.classList.remove('shakeComputer');

            // Re-enable buttons
            buttons.forEach(btn => btn.style.pointerEvents = 'auto');

            // Update emojis with actual choices
            playerHand.textContent = emojis[playerChoice];
            computerHand.textContent = emojis[computerChoice];

            // Determine winner
            compareChoices(playerChoice, computerChoice);
        }, 1500);
    });
});

function compareChoices(player, computer) {
    if (player === computer) {
        gameMessage.textContent = "It's a tie!";
        gameMessage.style.color = '#e0e0e0';
        return;
    }

    // Checking for Rock
    if (player === 'rock') {
        if (computer === 'scissors') {
            updateScore('player', 'You Win! Stone smashes Scissors.');
        } else {
            updateScore('computer', 'Computer Wins! Paper covers Stone.');
        }
    }
    // Checking for Paper
    else if (player === 'paper') {
        if (computer === 'rock') {
            updateScore('player', 'You Win! Paper covers Stone.');
        } else {
            updateScore('computer', 'Computer Wins! Scissors cuts Paper.');
        }
    }
    // Checking for Scissors
    else if (player === 'scissors') {
        if (computer === 'paper') {
            updateScore('player', 'You Win! Scissors cuts Paper.');
        } else {
            updateScore('computer', 'Computer Wins! Stone smashes Scissors.');
        }
    }
}

function updateScore(winner, message) {
    gameMessage.textContent = message;
    if (winner === 'player') {
        pScore++;
        playerScoreEl.textContent = pScore;
        gameMessage.style.color = '#4ade80'; // Success green
    } else {
        cScore++;
        computerScoreEl.textContent = cScore;
        gameMessage.style.color = '#f87171'; // Error red
    }
}
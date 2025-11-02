// UI and game state management module
const UI = (function () {
  let gameActive = false; // variable to check if game is active or not

  // show game over screen
  function showGameOver(score, distance, highScore) {
    const gameOverScreen = document.getElementById("game-over-screen");
    const finalScoreElement = document.getElementById("final-score");

    if (gameOverScreen && finalScoreElement) {
      finalScoreElement.textContent = `Score: ${score} | High Score: ${highScore}`;
      gameOverScreen.style.display = "flex";
    }

    gameActive = false;
  }

  // hide game over screen and start new game
  function startNewGame() {
    const gameOverScreen = document.getElementById("game-over-screen");

    if (gameOverScreen) {
      gameOverScreen.style.display = "none"; // hides game over screen when game is active
    }

    gameActive = true;
    return gameActive;
  }

  // check if game is active
  function isGameActive() {
    return gameActive;
  }

  // initialize UI
  function initialize() {
    const replayButton = document.getElementById("replay-button");
    if (replayButton) {
      replayButton.addEventListener("click", () => {
        if (typeof window.resetGame === "function") {
          window.resetGame();
        }
      });
    }

    // set initial game state
    gameActive = true;
  }

  return {
    showGameOver,
    startNewGame,
    isGameActive,
    initialize,
  };
})();

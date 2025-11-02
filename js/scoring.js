// scoring and sound management module
const Scoring = (function () {
  let currentScore = 0;
  let distanceTraveled = 0;
  let highScore = localStorage.getItem("spaceshipHighScore") || 0; // gets highscore stored in browser storage

  // initialize scoring
  function initialize() {
    currentScore = 0;
    distanceTraveled = 0;
    updateDisplay();
  }

  // oncrement score when obstacle is passed
  function obstaclePassed() {
    currentScore += 10; // 1 obstacle : 10 points
    updateDisplay();

    // play horn sound when an obstacle gets passed
    const hornSound = document.getElementById("horn-sound");
    if (hornSound) {
      hornSound.currentTime = 0;
      hornSound.play().catch((e) => console.log("Audio play failed:", e));
    }
  }

  // update distance traveled
  function updateDistance() {
    distanceTraveled += 1; // increases distance by 1 frame while spaceship moves
    updateDisplay();
  }

  // update UI display
  function updateDisplay() {
    const scoreElement = document.getElementById("score-display");
    const distanceElement = document.getElementById("distance-display");

    if (scoreElement) {
      scoreElement.textContent = `Score: ${currentScore}`;
    }

    if (distanceElement) {
      distanceElement.textContent = `Distance: ${distanceTraveled}`;
    }
  }

  // game over
  function gameOver() {
    if (currentScore > highScore) {
      // updates the highscore based on current run, if it's higher, the score gets updated
      highScore = currentScore;
      localStorage.setItem("spaceshipHighScore", highScore); // saves highscore in browser storage
    }

    return {
      score: currentScore,
      distance: distanceTraveled,
      highScore: highScore,
    };
  }

  // reset scoring for new game
  function reset() {
    initialize();
  }

  // get current high score
  function getHighScore() {
    return highScore;
  }

  return {
    initialize,
    obstaclePassed,
    updateDistance,
    updateDisplay,
    gameOver,
    reset,
    getHighScore,
  };
})();

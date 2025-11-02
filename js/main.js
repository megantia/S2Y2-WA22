// main game loop and initialization
(function () {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");

  // set canvas dimensions
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas); // resizes canvas when window size is changed

  let gameRunning = false;

  // initialize game components
  function initializeGame() {
    // event listeners
    document.addEventListener("keydown", Spaceship.handleKeyDown);
    document.addEventListener("keyup", Spaceship.handleKeyUp);

    // touch controls for mobile
    canvas.addEventListener("touchstart", Spaceship.handleTouchStart, {
      passive: false,
    });
    canvas.addEventListener("touchend", Spaceship.handleTouchEnd, {
      passive: false,
    });

    // initialize game modules with starting vlaues
    Spaceship.initialize(canvas.width, canvas.height);
    Obstacles.initialize();
    Scoring.initialize();
    Collision.reset();
    UI.initialize();

    gameRunning = true;

    // start game loop
    requestAnimationFrame(gameLoop);
  }

  // game loop
  function gameLoop() {
    if (!gameRunning) return; // exits if game is not running

    // clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // draw dynamic background
    drawDynamicBackground();

    // update game state
    if (UI.isGameActive()) {
      Spaceship.update(canvas.height);
      Obstacles.update(canvas.width, canvas.height);
      Collision.update();
      Scoring.updateDistance();

      // check for collisions
      if (
        Collision.checkSpaceshipObstacle(
          Spaceship.getBounds(),
          Obstacles.getObstacles()
        )
      ) {
        Spaceship.stopEngineSound();    //stops engine sound when collision happens
        const gameStats = Scoring.gameOver();   // displays game over screen when collision happens
        UI.showGameOver(
          gameStats.score,
          gameStats.distance,
          gameStats.highScore
        );
      }
    }

    // render game objects
    Obstacles.render(ctx);
    Spaceship.render(ctx);
    Collision.render(ctx);

    requestAnimationFrame(gameLoop);
  }
  //
  //   AI BLIND FEATURE : INSPIRED BY https://www.youtube.com/watch?v=k4Tyh-MVuxg
  //
  function drawDynamicBackground() {
    // create a starfield with parallax effect
    const starLayers = [
      { count: 50, speed: 0.2, size: 1, color: "#465C88" }, //slow blue stars
      { count: 30, speed: 0.5, size: 2, color: "#FF7A30" }, //medium speed orange stars
      { count: 20, speed: 1, size: 3, color: "#e11fceff" }, //fast white stars
    ];

    if (!window.stars) {
      window.stars = []; // stores all stars
      starLayers.forEach((layer) => {
        for (let i = 0; i < layer.count; i++) {
          //loops through the layers making it 'infinite'
          window.stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            speed: layer.speed,
            size: layer.size,
            color: layer.color,
          });
        }
      });
    }

    // draw and update stars
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    window.stars.forEach((star) => {
      star.x -= star.speed; //moves star based on speed
      if (star.x < 0) {
        star.x = canvas.width;
        star.y = Math.random() * canvas.height;
      }

      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2); // circles as the stars
      ctx.fill();
    });

    // draw "road" effect
    ctx.strokeStyle = "#465C88";
    ctx.lineWidth = 2;
    ctx.setLineDash([10, 20]);

    for (let i = 0; i < 5; i++) {
      const y = canvas.height * (i / 4); //divides canvas into 4 sections
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    ctx.setLineDash([]);
  }

  // reset game for replay
  window.resetGame = function () {
    Spaceship.reset(canvas.width, canvas.height);
    Obstacles.reset();
    Scoring.reset();
    Collision.reset();
    UI.startNewGame();
  };

  // start the game
  initializeGame();
})();

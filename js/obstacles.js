// bbstacle generation and management module
const Obstacles = (function () {
  const obstacleImage = new Image();
  obstacleImage.src = "./images/Comets.png";

  let obstacles = []; // array that stores obcsticles, active or not
  let obstacleSpeed = 5; // speed that obstacle moves toward spaceship
  let obstacleSpawnTimer = 0; // counts when to spawn new obstacle
  const obstacleSpawnInterval = 60; // spawns a new obstacle every 60 frames (about 1 second)

  // 5 column layout
  const columnPositions = [0.1, 0.3, 0.5, 0.7, 0.9];

  // initialize obstacles - resets for each new game
  function initialize() {
    obstacles = [];
    obstacleSpeed = 5;
    obstacleSpawnTimer = 0;
  }

  // update obstacles position and spawn new ones
  function update(canvasWidth, canvasHeight) {
    // move existing obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
      obstacles[i].x -= obstacleSpeed; // moves the obstacles at current speed

      // remove obstacles that are off-screen
      if (obstacles[i].x + obstacles[i].width < 0) {
        obstacles.splice(i, 1); // removes obstacles from array
        Scoring.obstaclePassed(); // increment score
      }
    }

    // spawn new obstacles
    obstacleSpawnTimer++;
    if (obstacleSpawnTimer >= obstacleSpawnInterval) {
      spawnObstacle(canvasWidth, canvasHeight);
      obstacleSpawnTimer = 0;

      // gradually increase difficulty by increasing speed with each new obstacle spawned
      if (obstacleSpeed < 12) {
        obstacleSpeed += 0.1;
      }
    }
  }

  // spawn a new obstacle
  function spawnObstacle(canvasWidth, canvasHeight) {
    const columnIndex = Math.floor(
      // randomly select a column
      PhysicsEngine.getRandomNumber(0, columnPositions.length)
    );
    const xPosition = canvasWidth;
    const yPosition = canvasHeight * columnPositions[columnIndex];
    const size = PhysicsEngine.getRandomNumber(30, 60); // random sizing

    obstacles.push({
      x: xPosition, // start at the right
      y: yPosition - size / 2, // center the obstacle in the column
      width: size,
      height: size,
      column: columnIndex, // stores which column obstacle is in
    });
  }

  // render all obstacles
  function render(ctx) {
    obstacles.forEach((obstacle) => {
      ctx.drawImage(
        obstacleImage,
        obstacle.x,
        obstacle.y,
        obstacle.width,
        obstacle.height
      );
    });
  }

  // get all obstacles for collision detection
  function getObstacles() {
    return obstacles;
  }

  // reset obstacles for new game
  function reset() {
    initialize();
  }

  return {
    initialize,
    update,
    render,
    getObstacles,
    reset,
  };
})();

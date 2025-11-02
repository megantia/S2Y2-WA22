// collision detection module
const Collision = (function () {
  const explosionImage = new Image();
  explosionImage.src = "./images/Explosion.png";

  let explosion = null;
  let explosionTimer = 0;
  const explosionDuration = 30; // explosion lasts for 30 frames

  // check collision between spaceship and obstacles
  function checkSpaceshipObstacle(spaceshipBounds, obstacles) {
    for (let i = 0; i < obstacles.length; i++) {
      if (rectangularCollision(spaceshipBounds, obstacles[i])) {
        // create explosion at collision point
        explosion = {
          x: spaceshipBounds.x + spaceshipBounds.width / 2 - 40, //displays explosion directly on spacehsip
          y: spaceshipBounds.y + spaceshipBounds.height / 2 - 40, //displays explosion directly on spacehsip
          width: 80,
          height: 80,
          timer: 0,
        };

        // play collision sound
        const collisionSound = document.getElementById("collision-sound");
        if (collisionSound) {
          collisionSound.currentTime = 0;
          collisionSound
            .play()
            .catch((e) => console.log("Audio play failed:", e));
        }

        return true; // sound will play if collision happens
      }
    }
    return false; // sound will not play if no collision is happening
  }

  // rectangular collision detection, detects if any of the edges of the rectangles are touching each other, if all are touching, collision happens
  function rectangularCollision(rect1, rect2) {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    );
  }

  // update explosion animation
  function update() {
    if (explosion) {
      explosionTimer++;
      if (explosionTimer >= explosionDuration) {
        explosion = null;
        explosionTimer = 0;
      }
    }
  }

  // render explosion, explosion opacity becomes normal after duration of explosion
  function render(ctx) {
    if (explosion) {
      const opacity = 1 - explosionTimer / explosionDuration;
      ctx.globalAlpha = opacity;
      ctx.drawImage(
        explosionImage,
        explosion.x,
        explosion.y,
        explosion.width,
        explosion.height
      );
      ctx.globalAlpha = 1;
    }
  }

  // reset collision state
  function reset() {
    explosion = null;
    explosionTimer = 0;
  }

  return {
    checkSpaceshipObstacle,
    update,
    render,
    reset,
  };
})();

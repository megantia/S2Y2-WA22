const Spaceship = (function () {
  const spaceshipImage = new Image();
  spaceshipImage.src = "./images/SpaceShip.png";

  let spaceshipPosition = { x: 0, y: 0 };
  let spaceshipDimensions = { width: 64, height: 64 };
  let isMovingUp = false;
  let isMovingDown = false;
  let upwardSpeed = 0;
  let downwardSpeed = 0;
  let engineSound = null;

  function initialize(canvasWidth, canvasHeight) {
    spaceshipPosition.x = canvasWidth * 0.2;
    spaceshipPosition.y = canvasHeight / 2;
    upwardSpeed = 0;
    downwardSpeed = 0;
    engineSound = document.getElementById('thrust-sound');
        if (engineSound) {
            engineSound.volume = 0.3;
            engineSound.loop = true; 
            engineSound.currentTime = 0;
            engineSound.play().catch(e => console.log("Engine sound play failed:", e));
        }
  }

  function update(canvasHeight) {
    // upward movement
    if (isMovingUp) {
      upwardSpeed = PhysicsEngine.applyInertia(
        upwardSpeed,
        PhysicsEngine.SpaceshipFloatAcceleration,
        0,
        PhysicsEngine.MaxSpaceshipFloatSpeed
      );
      // apply deceleration to downward speed when moving up
      downwardSpeed = PhysicsEngine.applyInertia(
        downwardSpeed,
        0,
        PhysicsEngine.SpaceshipFloatDeceleration,
        PhysicsEngine.MaxSpaceshipFloatSpeed
      );
    }
    // downward movement
    else if (isMovingDown) {
      downwardSpeed = PhysicsEngine.applyInertia(
        downwardSpeed,
        PhysicsEngine.SpaceshipFloatAcceleration,
        0,
        PhysicsEngine.MaxSpaceshipFloatSpeed
      );
      upwardSpeed = PhysicsEngine.applyInertia(
        upwardSpeed,
        0,
        PhysicsEngine.SpaceshipFloatDeceleration,
        PhysicsEngine.MaxSpaceshipFloatSpeed
      );
    }
    // no movement (apply deceleration to both)
    else {
      upwardSpeed = PhysicsEngine.applyInertia(
        upwardSpeed,
        0,
        PhysicsEngine.SpaceshipFloatDeceleration,
        PhysicsEngine.MaxSpaceshipFloatSpeed
      );
      downwardSpeed = PhysicsEngine.applyInertia(
        downwardSpeed,
        0,
        PhysicsEngine.SpaceshipFloatDeceleration,
        PhysicsEngine.MaxSpaceshipFloatSpeed
      );
    }

    // calculate net vertical movement
    const netVerticalSpeed = downwardSpeed - upwardSpeed;

    // calculate new position with gravity
    const newPosition = PhysicsEngine.calculateTrajectoryWithGravity(
      spaceshipPosition,
      { x: 0, y: netVerticalSpeed },
      PhysicsEngine.GravityPull
    );

    // keep spaceship within canvas bounds
    if (newPosition.y < 0) {
      newPosition.y = 0;
      upwardSpeed = 0; // reset speed when hitting top boundary
    } else if (newPosition.y + spaceshipDimensions.height > canvasHeight) {
      newPosition.y = canvasHeight - spaceshipDimensions.height;
      downwardSpeed = 0; // reset speed when hitting bottom boundary
    }

    spaceshipPosition = newPosition;
  }

  function render(ctx) {
    ctx.drawImage(
      spaceshipImage,
      spaceshipPosition.x,
      spaceshipPosition.y,
      spaceshipDimensions.width,
      spaceshipDimensions.height
    );
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
      isMovingUp = true;
    } else if (
      event.key === "ArrowDown" ||
      event.key === "s" ||
      event.key === "S"
    ) {
      isMovingDown = true;
    }
  }

  function handleKeyUp(event) {
    if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
      isMovingUp = false;
    } else if (
      event.key === "ArrowDown" ||
      event.key === "s" ||
      event.key === "S"
    ) {
      isMovingDown = false;
    }
  }

  function handleTouchStart(event) {
    const touchY = event.touches[0].clientY;
    const canvasHeight = event.target.height || window.innerHeight;

    if (touchY < canvasHeight / 2) {
      isMovingUp = true;
      isMovingDown = false;
    } else {
      isMovingDown = true;
      isMovingUp = false;
    }

    event.preventDefault();
  }

  function handleTouchEnd(event) {
    isMovingUp = false;
    isMovingDown = false;
    event.preventDefault();
  }

  function getBounds() {
    return {
      x: spaceshipPosition.x,
      y: spaceshipPosition.y,
      width: spaceshipDimensions.width,
      height: spaceshipDimensions.height,
    };
  }

  //stop engine sound on collision
  function stopEngineSound() {
    if (engineSound && !engineSound.paused) {
      engineSound.pause();
      engineSound.currentTime = 0;
    }
  }

  //start engine sound
  function startEngineSound() {
    if (engineSound && engineSound.paused) {
      engineSound.currentTime = 0;
      engineSound.play().catch(e => console.log("Engine sound play failed:", e));
    }
  }

  function reset(canvasWidth, canvasHeight) {
    initialize(canvasWidth, canvasHeight);
    upwardSpeed = 0;
    downwardSpeed = 0;
    isMovingUp = false;
    isMovingDown = false;
    
    // restart engine sound on reset for new game
    if (engineSound) {
      engineSound.currentTime = 0;
      engineSound.play().catch(e => console.log("Engine sound play failed:", e));
    }
  }

  return {
    initialize,
    update,
    render,
    handleKeyDown,
    handleKeyUp,
    handleTouchStart,
    handleTouchEnd,
    getBounds,
    stopEngineSound,
    startEngineSound,
    reset,
  };
})();
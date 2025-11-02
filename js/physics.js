// physics simulation module
const PhysicsEngine = (function () {
  let SpaceshipFloatSpeed = 0; // current vertical speed
  const SpaceshipFloatAcceleration = 0.5; // Speed that spaceship goes up
  const SpaceshipFloatDeceleration = 0.5; // speed that spaceship goes down
  const MaxSpaceshipFloatSpeed = 10; // limit speed
  const GravityPull = 0.5; // gravity simulation

  // calculations for smooth movement
  function calculateVectorMovement(currentPosition, angle, magnitude) {
    const x = currentPosition.x + Math.cos(angle) * magnitude; // horizontal angle
    const y = currentPosition.y + Math.sin(angle) * magnitude; // vertical angle
    return { x, y };
  }

  // apply inertia to movement
  function applyInertia(currentSpeed, acceleration, deceleration, maxSpeed) {
    let newSpeed = currentSpeed;

    if (acceleration > 0) {
      newSpeed += acceleration;
      if (newSpeed > maxSpeed) newSpeed = maxSpeed;
    } else if (deceleration > 0) {
      newSpeed -= deceleration;
      if (newSpeed < 0) newSpeed = 0;
    }

    return newSpeed;
  }

  // calculate trajectory with gravity-like pull
  function calculateTrajectoryWithGravity(position, velocity, gravity) {
    return {
      x: position.x + velocity.x, // horizontal movement
      y: position.y + velocity.y + gravity, //vertical movement, adds gravity to spaceship
    };
  }

  // random generator for obstacle placement
  function getRandomNumber(min, max) {
    return Math.random() * (max - min) + min;
  }

  // calculate angle between two points
  function calculateAngle(point1, point2) {
    return Math.atan2(point2.y - point1.y, point2.x - point1.x); //atan2 cacluclates angle between two points
  }

  return {
    SpaceshipFloatSpeed,
    SpaceshipFloatAcceleration,
    SpaceshipFloatDeceleration,
    MaxSpaceshipFloatSpeed,
    GravityPull,
    calculateVectorMovement,
    applyInertia,
    calculateTrajectoryWithGravity,
    getRandomNumber,
    calculateAngle,
  };
})();

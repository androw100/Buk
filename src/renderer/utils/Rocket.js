export class Rocket {
  constructor({
    id,
    speed, // in m/s
    distance = 0, // initial distance in km (default: 0 km from launcher)
    show = true,
    target,
    launcher,
    time = Date.now(), // timestamp when this state was recorded
  }) {
    this.id = id;
    this.speed = speed;
    this.distance = distance; // distance in kilometers
    this.show = show;
    this.time = time;
    this.target = target;
    this.launcher = launcher;
  }

  /**
   * Moves the rocket forward based on elapsed time and speed.
   * Updates distance and time.
   * Returns this for chaining.
   */
  move() {
    const now = Date.now();
    const elapsedSeconds = (now - this.time) / 1000;

    const distanceTraveled = (this.speed * elapsedSeconds) / 1000; // m to km
    this.distance += distanceTraveled;
    this.time = now;

    return this;
  }

  /**
   * Resets the rocket to a specific time and position (optional).
   * You can call this if you want to re-sync the rocket.
   */
  reset({ distance = 0, time = Date.now() } = {}) {
    this.distance = distance;
    this.time = time;
  }

  disconnect() {
    this.target = null;
    this.launcher = null;
    return this;
  }
}

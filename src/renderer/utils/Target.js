export class Target {
  constructor({
    id,
    H, // height
    S, // speed in m/s
    A3, // angle or direction component
    Ц, // target type
    Д, // distance in km
    direction,
    scanned = false,
    launcher = null,
    rocket = null,
    priority = 0,
    time = Date.now(),
  }) {
    this.id = id;
    this.H = H;
    this.S = S;
    this.A3 = A3;
    this.Ц = Ц;
    this.Д = Д; // Distance in kilometers
    this.direction = direction;
    this.time = time;
    this.launcher = launcher;
    this.rocket = rocket;
    this.priority = priority;
    this.scanned = scanned;
  }

  /**
   * Update this target's distance based on current time
   * and its speed. Also updates its time reference.
   * Speed is in meters per second (m/s), so convert to kilometers per second (km/s)
   */
  move() {
    const now = Date.now();
    const elapsedSeconds = (now - this.time) / 1000;

    // Calculate new distance in kilometers
    const distanceTraveledInKm = (this.S * elapsedSeconds) / 1000; // Convert meters to kilometers
    const newDistance = Math.max(0, this.Д - distanceTraveledInKm); // Ensure distance doesn't go negative

    this.Д = newDistance.toFixed(2); // Update distance
    this.time = now; // Update time reference for next move

    return this;
  }

  timeToDistance(distance, rocket) {
    const interceptDistance = parseFloat(this.prediction(rocket));
    const currentDistance = parseFloat(this.Д); // Current distance of the target
    const targetSpeedKmS = this.S / 1000; // Convert target's speed to km/s
    const goalDistance = distance || 45; // Default goal distance is 45 km if not specified

    // If no valid intercept point, return 00:00
    if (
      isNaN(interceptDistance) ||
      targetSpeedKmS <= 0 ||
      currentDistance <= goalDistance
    ) {
      return '000';
    }

    // Calculate how far the target is from the intercept point
    const distanceToCover = interceptDistance - goalDistance;

    // If target has already passed the intercept point, return 00:00
    if (distanceToCover <= 0) {
      return '000';
    }

    // Calculate how much time is left for the target to reach the intercept point
    const timeInSeconds = distanceToCover / targetSpeedKmS;

    // Convert the time in seconds to minutes and seconds
    const seconds = Math.floor(timeInSeconds);
    const pad = (n) => n.toString().padStart(3, '0');

    return `${pad(seconds)}`;
  }

  // timeToDistance(distance) {
  //   const currentDistance = parseFloat(this.Д);
  //   const targetSpeedKmS = this.S / 1000;

  //   // If already reached or passed the target distance
  //   if (currentDistance <= distance || targetSpeedKmS <= 0) return '00:00';

  //   const timeInSeconds = (currentDistance - distance) / targetSpeedKmS;

  //   const minutes = Math.floor(timeInSeconds / 60);
  //   const seconds = Math.floor(timeInSeconds % 60);

  //   const pad = (n) => n.toString().padStart(2, '0');

  //   return `${pad(minutes)}:${pad(seconds)}`;
  // }

  prediction(rocket) {
    const now = Date.now();
    const targetSpeedKmS = this.S / 1000;
    const rocketSpeedKmS = rocket.speed / 1000;
    const rocketDistance = rocket.distance || 0;

    const rocketLaunchDelay = (rocket.time - now) / 1000;

    // Update target distance with delay if rocket not yet launched
    const effectiveTargetDistance =
      this.Д - targetSpeedKmS * Math.max(0, rocketLaunchDelay);

    const relativeSpeed = rocketSpeedKmS + targetSpeedKmS;

    if (relativeSpeed <= 0) return null;

    const initialGap = effectiveTargetDistance - rocketDistance;
    if (initialGap <= 0) return rocketDistance;

    const timeToIntercept = initialGap / relativeSpeed;

    const interceptDistance = rocketDistance + rocketSpeedKmS * timeToIntercept;

    return interceptDistance.toFixed(2);
  }

  disconnect() {
    this.rocket = null;
    this.launcher = null;
    this.scanned = false;
    this.priority = null;

    return this;
  }
}

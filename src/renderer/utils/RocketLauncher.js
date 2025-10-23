export class RocketLauncher {
  constructor({ id, target = null, rocket = null }) {
    this.id = id;
    this.target = target;
    this.rocket = rocket;
  }
}

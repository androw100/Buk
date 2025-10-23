export class AngleConverter {
  static toRadians(degrees) {
    return (degrees - 90) * (Math.PI / 180);
  }

  static toDegrees(radians) {
    return (radians - 90) * (180 / Math.PI);
  }
}

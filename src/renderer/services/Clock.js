export class Clock {
  static minutes(mins) {
    return mins * 60 * 1000;
  }
  static after(mins, time) {
    return time >= this.minutes(mins);
  }

  static beforeMils(mils, time) {
    return time < mils;
  }

  static afterMils(mils, time) {
    return time >= mils;
  }
}

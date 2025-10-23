export class DuConvert {
  static toDu(degree) {
    return ((degree * 5) / 30) * 6;
  }
  static toDegree(du) {
    return du / 6;
  }
}

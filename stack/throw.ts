enum Color {
  Red,
  Green,
}

class Point {
  constructor(
    public x: number,
    public y: number,
  ) {}
}

console.log(Color.Green, new Point(1, 2));
throw new Error("ここは14行目");

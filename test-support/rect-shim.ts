export class RectShim {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  constructor(x: number, y: number, width: number, height: number) {
    this.x = this.left = x;
    this.y = this.top = y;
    this.width = width;
    this.height = height;
    this.right = x + width;
    this.bottom = y + height;
  }
}

export const rect = (left: number, top: number, width: number, height: number): DOMRect =>
  new RectShim(left, top, width, height) as DOMRect;

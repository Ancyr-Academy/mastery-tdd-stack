export class Stack {
  private elements: string[] = [];

  push(element: string): void {
    this.elements.push(element);
  }

  size(): number {
    return this.elements.length
  }

  peek(): string {
    return this.elements[this.elements.length - 1]
  }
}

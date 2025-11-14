export class Stack {
  private elements: string[] = [];

  push(element: string): void {
    this.elements.push(element);
  }

  size(): number {
    return this.elements.length
  }

  peek(): string {
    if (this.isEmpty()) {
      throw new Error('Cannot peek from an empty stack');
  }
    return this.elements[this.elements.length - 1]
  }

  pop(): string {
    if (this.isEmpty()) {
      throw new Error('Cannot pop from an empty stack');
  }

    return this.elements.pop()!;
}

private isEmpty(): boolean {
    return this.elements.length === 0;
  }
}

import { describe, it, expect } from 'vitest';
import { Stack } from './Stack.js';

describe('Stack', () => {
  describe('size', () => {
    it('returns 0 when stack is newly created', () => {
      const stack = new Stack();

      expect(stack.size()).toBe(0);
    });

    it('returns 1 when one element is pushed in', () => {
      const stack = new Stack();

      stack.push('element');

      expect(stack.size()).toBe(1);
    })

    it('returns 2 when two elements are pushed in', () => {
      const stack = new Stack();

      stack.push('first')
      stack.push('second')

      expect(stack.size()).toBe(2)
    })
  });

  describe('peek', () => {
    it('returns the last element pushed in', () =>{
      const stack = new Stack();

      stack.push('first')
      stack.push('second')

      expect(stack.peek()).toBe('second')
    })

    it('throws an error when peeking into an empty stack', () =>{
      const stack = new Stack();

      expect(() => stack.peek()).toThrow('Cannot peek from an empty stack');
    } )
  })

  describe('pop', () => {
    it('returns and removes the last element pushed in', () =>{
      const stack = new Stack();

      stack.push('first')
      stack.push('second')

      expect(stack.pop()).toBe('second')
      expect(stack.size()).toBe(1)
    })

    it('throws an error when popping from an empty stack', () =>{
      const stack = new Stack();

      expect(() => stack.pop()).toThrow('Cannot pop from an empty stack');
    })
  });
});

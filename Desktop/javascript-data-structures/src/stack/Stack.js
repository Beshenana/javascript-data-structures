export class Stack {
    constructor() {
        this.items = [];
    }

    // Add an element to the top
    push(value) {
        this.items.push(value);
    }

    // Remove and return the top element
    pop() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items.pop();
    }

    // Return the top element without removing it
    peek() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items[this.items.length - 1];
    }

    // Check whether the stack is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Return the number of elements
    size() {
        return this.items.length;
    }

    // Remove all elements
    clear() {
        this.items = [];
    }
}

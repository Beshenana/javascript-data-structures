
export class Queue {
    constructor() {
        this.items = [];
    }

    // Add an element to the rear
    enqueue(value) {
        this.items.push(value);
    }

    // Remove and return the front element
    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items.shift();
    }

    // Return the front element without removing it
    front() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items[0];
    }

    // Return the rear element
    rear() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items[this.items.length - 1];
    }

    // Check whether the queue is empty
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

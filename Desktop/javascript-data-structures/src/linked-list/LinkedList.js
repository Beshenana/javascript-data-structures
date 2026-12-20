import { Node } from './Node.js';

export class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }

    // Add an element to the end
    append(value) {
        const newNode = new Node(value);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.length++;
    }

    // Add an element to the beginning
    prepend(value) {
        const newNode = new Node(value);

        newNode.next = this.head;
        this.head = newNode;

        this.length++;
    }

    // Insert an element at a specific index
    insertAt(index, value) {
        if (index < 0 || index > this.length) {
            return false;
        }

        if (index === 0) {
            this.prepend(value);
            return true;
        }

        const newNode = new Node(value);
        let current = this.head;

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        newNode.next = current.next;
        current.next = newNode;

        this.length++;
        return true;
    }

    // Remove the first matching value
    remove(value) {
        if (this.head === null) {
            return false;
        }

        if (this.head.value === value) {
            this.head = this.head.next;
            this.length--;
            return true;
        }

        let current = this.head;

        while (current.next !== null) {
            if (current.next.value === value) {
                current.next = current.next.next;
                this.length--;
                return true;
            }

            current = current.next;
        }

        return false;
    }

    // Remove an element at a specific index
    removeAt(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        let removedNode;

        if (index === 0) {
            removedNode = this.head;
            this.head = this.head.next;
        } else {
            let current = this.head;

            for (let i = 0; i < index - 1; i++) {
                current = current.next;
            }

            removedNode = current.next;
            current.next = removedNode.next;
        }

        this.length--;
        return removedNode.value;
    }

    // Find the first node containing a value
    find(value) {
        let current = this.head;
        let index = 0;

        while (current !== null) {
            if (current.value === value) {
                return index;
            }

            current = current.next;
            index++;
        }

        return -1;
    }

    // Get an element at a specific index
    get(index) {
        if (index < 0 || index >= this.length) {
            return undefined;
        }

        let current = this.head;

        for (let i = 0; i < index; i++) {
            current = current.next;
        }

        return current.value;
    }

    // Return the number of nodes
    size() {
        return this.length;
    }

    // Check whether the list is empty
    isEmpty() {
        return this.length === 0;
    }

    // Remove all nodes
    clear() {
        this.head = null;
        this.length = 0;
    }

    // Convert the linked list into an array
    toArray() {
        const result = [];
        let current = this.head;

        while (current !== null) {
            result.push(current.value);
            current = current.next;
        }

        return result;
    }
}

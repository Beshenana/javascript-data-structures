# Project Architecture — JavaScript Data Structures

## 1. Introduction

This project is a reusable JavaScript library that implements three fundamental data structures: Stack, Queue, and Singly Linked List.

The library is developed using Object-Oriented Programming (OOP) and a modular architecture. Each data structure has its own implementation file, making the project easier to understand, maintain, and extend.

## 2. Project Architecture

The project follows a modular folder structure.

```text
javascript-data-structures/
│
├── src/
│   ├── stack/
│   │   └── Stack.js
│   │
│   ├── queue/
│   │   └── Queue.js
│   │
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   │
│   └── index.js
│
├── examples/
│   └── usage.js
│
├── docs/
│   └── architecture.md
│
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

## 3. File Responsibilities

### 3.1 Stack.js

Location: `src/stack/Stack.js`

This file contains the Stack class.

A Stack follows the Last In, First Out (LIFO) principle. The last element added is the first element removed.

The implementation uses a JavaScript array to store elements.

Main responsibilities:

- Add elements using `push()`.
- Remove the top element using `pop()`.
- View the top element using `peek()`.
- Check whether the stack is empty.
- Return the number of elements.
- Remove all elements.

### 3.2 Queue.js

Location: `src/queue/Queue.js`

This file contains the Queue class.

A Queue follows the First In, First Out (FIFO) principle. The first element added is the first element removed.

The implementation uses a JavaScript array to store elements.

Main responsibilities:

- Add elements at the rear using `enqueue()`.
- Remove elements from the front using `dequeue()`.
- View the front and rear elements.
- Check whether the queue is empty.
- Return the number of elements.
- Remove all elements.

### 3.3 Node.js

Location: `src/linked-list/Node.js`

This file contains the Node class.

A Node represents an individual element in a singly linked list.

Each node contains two properties:

- `value`: Stores the actual data.
- `next`: Stores a reference to the next node.

Initially, `next` is set to `null` because a newly created node does not point to another node.

### 3.4 LinkedList.js

Location: `src/linked-list/LinkedList.js`

This file contains the LinkedList class.

It imports the Node class and uses Node objects to build a singly linked list.

The class maintains:

- `head`: A reference to the first node.
- `length`: The total number of nodes.

Main responsibilities:

- Add elements at the beginning and end.
- Insert elements at a specified index.
- Remove elements by value or index.
- Find elements.
- Retrieve elements by index.
- Check the list size and whether it is empty.
- Clear the list.
- Convert the list into a JavaScript array.

### 3.5 index.js

Location: `src/index.js`

This file is the central entry point of the library.

It exports the public classes from their individual modules.

```javascript
export { Stack } from './stack/Stack.js';
export { Queue } from './queue/Queue.js';
export { Node } from './linked-list/Node.js';
export { LinkedList } from './linked-list/LinkedList.js';
```

This allows users to import the required classes from one location instead of importing them individually from different folders.

### 3.6 usage.js

Location: `examples/usage.js`

This file demonstrates how to use the library.

It imports Stack, Queue, and LinkedList from the central entry point and demonstrates their available operations.

It serves as a practical example for developers using the library.

### 3.7 package.json

This file contains the package metadata and configuration.

It defines:

- Package name and version.
- Project description.
- Main entry point.
- JavaScript module system.
- npm scripts.
- Keywords.
- Author.
- License.

The project uses ES Modules through the `"type": "module"` configuration.

## 4. How the Data Structures Work

### 4.1 Stack

The Stack stores elements in an array.

Example:

```javascript
stack.push(10);
stack.push(20);
stack.push(30);
```

Logical representation:

```text
TOP → 30
      20
      10
```

Calling `pop()` removes and returns `30`, because the last element added is removed first.

### 4.2 Queue

The Queue stores elements in an array.

Example:

```javascript
queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
```

Logical representation:

```text
FRONT → 10 → 20 → 30 ← REAR
```

Calling `dequeue()` removes and returns `10`, because the first element added is removed first.

### 4.3 Singly Linked List

The LinkedList uses Node objects connected through references.

Example:

```javascript
const list = new LinkedList();

list.append(10);
list.append(20);
list.append(30);
```

Logical representation:

```text
HEAD
  |
  v
[10 | next] → [20 | next] → [30 | null]
```

Each node points to the next node. The final node points to `null`, indicating the end of the list.

## 5. Data Structure Operations and Time Complexity

The following table describes the expected time complexity of the current implementations.

| Data Structure | Operation | Time Complexity |
|---|---|---|
| Stack | push() | O(1) amortized |
| Stack | pop() | O(1) |
| Stack | peek() | O(1) |
| Stack | size() | O(1) |
| Queue | enqueue() | O(1) amortized |
| Queue | dequeue() | O(n) |
| Queue | front() | O(1) |
| Queue | rear() | O(1) |
| Linked List | append() | O(n) |
| Linked List | prepend() | O(1) |
| Linked List | insertAt() | O(n) |
| Linked List | remove() | O(n) |
| Linked List | removeAt() | O(n) |
| Linked List | find() | O(n) |
| Linked List | get() | O(n) |
| Linked List | size() | O(1) |

Note: Queue dequeue() uses JavaScript array `shift()`, which moves the remaining elements and therefore takes linear time.

## 6. Design Decisions

The following design decisions were made during development:

1. **Object-Oriented Programming:** Each data structure is implemented as a JavaScript class.
2. **Modular Architecture:** Each major component is placed in its own file.
3. **Separate Node Class:** The linked list uses a dedicated Node class to represent individual nodes.
4. **JavaScript Arrays:** Arrays are used internally for Stack and Queue implementations.
5. **Central Exports:** The index.js file provides a single public entry point.
6. **ES Modules:** The project uses modern JavaScript import and export syntax.
7. **No External Dependencies:** The library uses built-in JavaScript functionality and does not require external packages.

## 7. Conclusion

The project demonstrates the implementation of fundamental data structures using JavaScript and Object-Oriented Programming.

Its modular structure separates responsibilities, supports reuse, and makes the library easier to maintain and extend.

The resulting package provides a simple interface for working with Stack, Queue, and Singly Linked List data structures.
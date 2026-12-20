# JavaScript Data Structures

A reusable JavaScript library implementing fundamental data structures using Object-Oriented Programming (OOP).

## Features

This library currently provides three fundamental data structures:

- **Stack** — Follows the Last In, First Out (LIFO) principle.
- **Queue** — Follows the First In, First Out (FIFO) principle.
- **Linked List** — A singly linked list built using separate Node objects.

## Project Structure

```text
javascript-data-structures/
├── src/
│   ├── stack/
│   │   └── Stack.js
│   ├── queue/
│   │   └── Queue.js
│   ├── linked-list/
│   │   ├── Node.js
│   │   └── LinkedList.js
│   └── index.js
├── examples/
│   └── usage.js
├── docs/
│   └── architecture.md
├── .gitignore
├── LICENSE
├── package.json
└── README.md
```

## Requirements

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone https://github.com/beshenana/javascript-data-structures.git
cd javascript-data-structures
```

No external dependencies are required.

## Importing the Library

Import the data structures from the central entry point:

```javascript
import { Stack, Queue, LinkedList } from './src/index.js';
```

## Usage

### 1. Stack

A Stack follows the Last In, First Out (LIFO) principle. The last element added is the first element removed.

```javascript
import { Stack } from './src/index.js';

const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);

console.log(stack.peek());     // 30
console.log(stack.pop());      // 30
console.log(stack.size());     // 2
console.log(stack.isEmpty());  // false

stack.clear();
```

**Available methods:**

| Method | Description |
|---|---|
| `push(value)` | Adds an element to the top. |
| `pop()` | Removes and returns the top element. |
| `peek()` | Returns the top element without removing it. |
| `isEmpty()` | Checks whether the stack is empty. |
| `size()` | Returns the number of elements. |
| `clear()` | Removes all elements. |

### 2. Queue

A Queue follows the First In, First Out (FIFO) principle. The first element added is the first element removed.

```javascript
import { Queue } from './src/index.js';

const queue = new Queue();

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log(queue.front());    // 10
console.log(queue.rear());     // 30
console.log(queue.dequeue());  // 10
console.log(queue.size());     // 2
console.log(queue.isEmpty());  // false

queue.clear();
```

**Available methods:**

| Method | Description |
|---|---|
| `enqueue(value)` | Adds an element to the rear. |
| `dequeue()` | Removes and returns the front element. |
| `front()` | Returns the front element. |
| `rear()` | Returns the rear element. |
| `isEmpty()` | Checks whether the queue is empty. |
| `size()` | Returns the number of elements. |
| `clear()` | Removes all elements. |

### 3. Linked List

A singly linked list consists of nodes. Each node stores a value and a reference to the next node.

```javascript
import { LinkedList } from './src/index.js';

const list = new LinkedList();

list.append(10);
list.append(20);
list.prepend(5);

console.log(list.toArray());  // [5, 10, 20]

list.insertAt(1, 15);

console.log(list.toArray());  // [5, 15, 10, 20]

console.log(list.find(10));   // 2
console.log(list.get(0));     // 5

list.remove(15);
list.removeAt(0);

console.log(list.toArray());  // [10, 20]

list.clear();
```

**Available methods:**

| Method | Description |
|---|---|
| `append(value)` | Adds an element to the end. |
| `prepend(value)` | Adds an element to the beginning. |
| `insertAt(index, value)` | Inserts an element at an index. |
| `remove(value)` | Removes the first matching value. |
| `removeAt(index)` | Removes an element at an index. |
| `find(value)` | Returns the index of the first matching value. |
| `get(index)` | Returns the value at an index. |
| `size()` | Returns the number of nodes. |
| `isEmpty()` | Checks whether the list is empty. |
| `clear()` | Removes all nodes. |
| `toArray()` | Converts the list into an array. |

## Running the Examples

Run all data structure examples using:

```bash
npm run example
```

## Design Principles

- Object-Oriented Programming.
- Modular file organization.
- Reusable classes.
- Encapsulation of data structure operations.
- A central entry point for public exports.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.
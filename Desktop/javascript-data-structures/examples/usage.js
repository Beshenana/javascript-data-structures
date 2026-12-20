
import { Stack, Queue, LinkedList } from '../src/index.js';

console.log('================================');
console.log(' JAVASCRIPT DATA STRUCTURES');
console.log('================================');

// ==================================
// 1. STACK
// ==================================

console.log('\n========== STACK ==========');

const stack = new Stack();

console.log('\nAdding elements:');

stack.push(10);
stack.push(20);
stack.push(30);

console.log('Pushed: 10, 20, 30');

console.log('Top element:', stack.peek());
console.log('Stack size:', stack.size());
console.log('Is empty?', stack.isEmpty());

console.log('\nRemoving an element:');
console.log('Popped:', stack.pop());
console.log('New top:', stack.peek());
console.log('New size:', stack.size());

stack.clear();

console.log('After clear, empty?', stack.isEmpty());


// ==================================
// 2. QUEUE
// ==================================

console.log('\n========== QUEUE ==========');

const queue = new Queue();

console.log('\nAdding elements:');

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);

console.log('Enqueued: 10, 20, 30');

console.log('Front element:', queue.front());
console.log('Rear element:', queue.rear());
console.log('Queue size:', queue.size());
console.log('Is empty?', queue.isEmpty());

console.log('\nRemoving an element:');
console.log('Dequeued:', queue.dequeue());
console.log('New front:', queue.front());
console.log('New size:', queue.size());

queue.clear();

console.log('After clear, empty?', queue.isEmpty());


// ==================================
// 3. LINKED LIST
// ==================================

console.log('\n========== LINKED LIST ==========');

const list = new LinkedList();

console.log('\nAppending elements:');

list.append(10);
list.append(20);
list.append(30);

console.log('After append:', list.toArray());

console.log('\nPrepending an element:');

list.prepend(5);

console.log('After prepend:', list.toArray());

console.log('\nInserting an element:');

const inserted = list.insertAt(2, 15);

console.log('Insert successful?', inserted);
console.log('After insertAt:', list.toArray());

console.log('\nFinding an element:');

console.log('Index of 20:', list.find(20));
console.log('Index of 100:', list.find(100));

console.log('\nGetting an element:');

console.log('Element at index 2:', list.get(2));

console.log('\nRemoving an element by value:');

const removed = list.remove(15);

console.log('Remove successful?', removed);
console.log('After remove:', list.toArray());

console.log('\nRemoving an element by index:');

console.log('Removed value:', list.removeAt(0));
console.log('After removeAt:', list.toArray());

console.log('\nChecking list information:');

console.log('List size:', list.size());
console.log('Is empty?', list.isEmpty());

console.log('\nClearing the linked list:');

list.clear();

console.log('After clear:', list.toArray());
console.log('Is empty?', list.isEmpty());

console.log('\n================================');
console.log(' ALL EXAMPLES COMPLETED');
console.log('================================');

const code = `// STACK — LIFO (Last In, First Out)
Stack<Integer> stack = new Stack<>();
stack.push(10); stack.push(20); stack.push(30);
int top = stack.peek();   // 30
int out = stack.pop();    // removes 30

// QUEUE — FIFO (First In, First Out)
Queue<Integer> q = new LinkedList<>();
q.add(10); q.add(20); q.add(30);
int front = q.peek();     // 10
int served = q.remove();  // removes 10`;

export default {
  id: 'stack-queue',
  title: 'Stack & Queue',
  shortTitle: 'Stack & Queue',
  group: '2. Stack & Queue',
  visualType: 'stack-queue',
  definition: 'Stack follows LIFO (Last In, First Out) like stacked plates; Queue follows FIFO (First In, First Out) like a ticket line.',
  description: 'Side-by-side push/pop (LIFO) vs. enqueue/dequeue (FIFO) operations.',
  code,
  autoPlayMs: 2200,
  steps: [
    {
      title: 'LIFO vs. FIFO Rules',
      explanation: 'Both store elements linearly — they only differ in which item comes out first!',
      line: 1,
      state: {
        stack: [],
        queue: [],
        stackAction: 'Empty (LIFO)',
        queueAction: 'Empty (FIFO)',
        highlightStack: null,
        highlightQueue: null,
        note: 'Stack: stack of plates  •  Queue: ticket counter line',
      },
    },
    {
      title: 'Insert 10 into Both',
      explanation: 'push(10) adds to top of Stack; add(10) joins the front/rear of Queue.',
      line: 3,
      state: {
        stack: [10],
        queue: [10],
        stackAction: 'push(10)',
        queueAction: 'add(10)',
        highlightStack: 0,
        highlightQueue: 0,
      },
    },
    {
      title: 'Insert 20 into Both',
      explanation: '20 stacks on top of 10 in Stack, and stands behind 10 in Queue.',
      line: 9,
      state: {
        stack: [10, 20],
        queue: [10, 20],
        stackAction: 'push(20)',
        queueAction: 'add(20)',
        highlightStack: 1,
        highlightQueue: 1,
      },
    },
    {
      title: 'Insert 30 into Both',
      explanation: '30 is now at Stack TOP and at Queue REAR.',
      line: 3,
      state: {
        stack: [10, 20, 30],
        queue: [10, 20, 30],
        stackAction: 'push(30)',
        queueAction: 'add(30)',
        highlightStack: 2,
        highlightQueue: 2,
      },
    },
    {
      title: 'Peek Both (Without Removing)',
      explanation: 'Stack.peek() sees 30 (newest); Queue.peek() sees 10 (oldest).',
      line: 4,
      state: {
        stack: [10, 20, 30],
        queue: [10, 20, 30],
        stackAction: 'peek() → 30',
        queueAction: 'peek() → 10',
        peekStack: 2,
        peekQueue: 0,
        note: 'peek() reads the next item out without modifying size.',
      },
    },
    {
      title: 'Remove: Pop 30 vs. Dequeue 10',
      explanation: 'Stack pops 30 (Last In, First Out). Queue removes 10 (First In, First Out)!',
      line: 5,
      state: {
        stack: [10, 20],
        queue: [20, 30],
        stackAction: 'pop() → 30',
        queueAction: 'remove() → 10',
        removedStack: 30,
        removedQueue: 10,
        note: 'Same input order (10, 20, 30) — opposite exit order!',
      },
    },
    {
      title: 'Real-World Uses & Complexity',
      explanation: 'Every push, pop, add, remove, and peek runs in O(1) constant time.',
      line: 11,
      state: {
        stack: [10, 20],
        queue: [20, 30],
        stackAction: 'LIFO • O(1)',
        queueAction: 'FIFO • O(1)',
        summary: true,
        uses: {
          stack: 'Undo/Redo, Browser Back, Function Call Stack',
          queue: 'Printer Jobs, BFS Search, Customer Support Line',
        },
      },
    },
  ],
};

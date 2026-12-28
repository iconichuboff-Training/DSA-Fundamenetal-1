const code = `class Node {
    int data;
    Node next;
    Node(int data) { this.data = data; }
}

// 1. Insert at head — O(1)
Node newNode = new Node(5);
newNode.next = head;
head = newNode;

// 2. Traverse — O(n)
Node curr = head;
while (curr != null) {
    System.out.print(curr.data + " -> ");
    curr = curr.next;
}

// 3. Delete middle node (skip curr)
prev.next = curr.next;`;

export default {
  id: 'linked-list',
  title: 'Linked List',
  shortTitle: 'Linked List',
  group: '1. Linked List',
  visualType: 'linked-list',
  definition: 'A linear chain of nodes where each node stores data and a next pointer linking to the following node (ending at null).',
  description: 'Nodes, next pointers, traversal, head/tail insert, and deletion.',
  code,
  autoPlayMs: 2400,
  steps: [
    {
      title: 'What is a Node?',
      explanation: 'Every node has two parts: the value (data) and a reference (next) to the next node.',
      line: 1,
      state: {
        mode: 'anatomy',
        nodes: [{ id: 'n1', data: 10, role: 'highlight', nextLabel: 'next' }],
        badge: 'data + next pointer',
        comparison: {
          left: 'Array: Fixed size, side-by-side memory',
          right: 'Linked List: Dynamic size, pointer-linked',
        },
      },
    },
    {
      title: 'Linked Chain: 10 → 20 → 30',
      explanation: 'head points to the first node; the last node points to null (end of list).',
      line: 4,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n1', data: 10, tag: 'head' },
          { id: 'n2', data: 20 },
          { id: 'n3', data: 30 },
        ],
        badge: '3 nodes linked',
        note: 'Memory addresses can be scattered anywhere — next links keep order!',
      },
    },
    {
      title: 'Traverse: curr at 10',
      explanation: 'Start a temporary pointer curr at head and read node 10.',
      line: 13,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n1', data: 10, tag: 'head', pointer: 'curr', role: 'active' },
          { id: 'n2', data: 20 },
          { id: 'n3', data: 30 },
        ],
        badge: 'Visit: 10',
        output: '10 → ',
      },
    },
    {
      title: 'Traverse: curr at 20',
      explanation: 'Follow curr = curr.next to reach node 20.',
      line: 16,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n1', data: 10, tag: 'head', role: 'visited' },
          { id: 'n2', data: 20, pointer: 'curr', role: 'active' },
          { id: 'n3', data: 30 },
        ],
        badge: 'Visit: 20',
        output: '10 → 20 → ',
      },
    },
    {
      title: 'Traverse: curr at 30 → null',
      explanation: 'Visit 30, then next is null so the while loop stops.',
      line: 14,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n1', data: 10, tag: 'head', role: 'visited' },
          { id: 'n2', data: 20, role: 'visited' },
          { id: 'n3', data: 30, pointer: 'curr', role: 'active' },
        ],
        badge: 'Time: O(n)',
        output: '10 → 20 → 30 → null',
      },
    },
    {
      title: 'Insert 5 at Head — Create Node',
      explanation: 'Point newNode.next to the current head (10) first so we never lose the list.',
      line: 8,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n0', data: 5, pointer: 'new', role: 'new' },
          { id: 'n1', data: 10, tag: 'head' },
          { id: 'n2', data: 20 },
          { id: 'n3', data: 30 },
        ],
        badge: 'newNode.next = head',
        note: 'Always link the new node before moving head!',
      },
    },
    {
      title: 'Insert 5 at Head — Move Head',
      explanation: 'Set head = newNode. Instant O(1) insert — no shifting needed!',
      line: 10,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n0', data: 5, tag: 'head', role: 'sorted' },
          { id: 'n1', data: 10 },
          { id: 'n2', data: 20 },
          { id: 'n3', data: 30 },
        ],
        badge: 'Insert Head: O(1)',
        note: 'Arrays need O(n) shifting to insert at index 0!',
      },
    },
    {
      title: 'Insert 40 at Tail',
      explanation: 'Link the last node’s next pointer from null to the new node 40.',
      line: 16,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n0', data: 5, tag: 'head' },
          { id: 'n1', data: 10 },
          { id: 'n2', data: 20 },
          { id: 'n3', data: 30 },
          { id: 'n4', data: 40, pointer: 'new', role: 'new' },
        ],
        badge: 'tail.next = 40',
      },
    },
    {
      title: 'Delete Node 20 (Bypass Link)',
      explanation: 'Point prev (10).next straight to 30, skipping node 20 completely.',
      line: 20,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n0', data: 5, tag: 'head' },
          { id: 'n1', data: 10, pointer: 'prev', role: 'active' },
          { id: 'n2', data: 20, role: 'deleted' },
          { id: 'n3', data: 30, pointer: 'next', role: 'sorted' },
          { id: 'n4', data: 40 },
        ],
        badge: 'prev.next = curr.next',
        note: 'Node 20 is unlinked — garbage collector cleans it up.',
      },
    },
    {
      title: 'Final Linked List',
      explanation: 'Remaining chain is 5 → 10 → 30 → 40 → null (4 nodes).',
      line: 20,
      state: {
        mode: 'chain',
        nodes: [
          { id: 'n0', data: 5, tag: 'head' },
          { id: 'n1', data: 10 },
          { id: 'n3', data: 30 },
          { id: 'n4', data: 40 },
        ],
        badge: 'Done • 4 nodes',
        output: '5 → 10 → 30 → 40 → null',
      },
    },
  ],
};

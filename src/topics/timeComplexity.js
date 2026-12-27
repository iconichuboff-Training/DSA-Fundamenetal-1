const code = `// O(1) — Constant
int x = arr[0];

// O(log n) — Logarithmic (Binary Search)
while (low <= high) { /* cut range in half */ }

// O(n) — Linear
for (int i = 0; i < n; i++) { /* visit each */ }

// O(n log n) — Linearithmic (Merge / Quick Sort)
mergeSort(arr, 0, n - 1);

// O(n²) — Quadratic (Nested Loop)
for (int i = 0; i < n; i++)
    for (int j = 0; j < n; j++) { /* pairs */ }`;

export default {
  id: 'time-complexity-graph',
  title: 'Time Complexity & Big-O Graph',
  shortTitle: 'Big-O Graph',
  group: '6. Time Complexity',
  visualType: 'big-o',
  description: 'Compare growth curves O(1), O(log n), O(n), O(n log n), and O(n²).',
  code,
  autoPlayMs: 2800,
  steps: [
    {
      title: 'What is Big-O Notation?',
      explanation: 'Big-O measures how fast operations grow as input size n gets bigger.',
      line: null,
      state: {
        activeCurve: 'all-intro',
        badge: 'Growth Rate vs. Input Size (n)',
        exampleOps: 'Focus on shape of the curve as n grows large.',
        analogy: 'Like comparing walking, biking, and flying as distance increases.',
      },
    },
    {
      title: 'O(1) — Constant Time',
      explanation: 'Always takes 1 step regardless of whether n is 10 or 1,000,000.',
      line: 2,
      state: {
        activeCurve: 'O(1)',
        badge: 'Flat Line — Fastest Possible',
        exampleOps: 'n = 100 → 1 op  |  n = 10,000 → 1 op',
        analogy: 'Opening a book directly to page 42.',
      },
    },
    {
      title: 'O(log n) — Logarithmic Time',
      explanation: 'Cuts the remaining work in half every single step (e.g., Binary Search).',
      line: 5,
      state: {
        activeCurve: 'O(log n)',
        badge: 'Barely Grows — Very Fast',
        exampleOps: 'n = 1,000 → ~10 ops  |  n = 1,000,000 → ~20 ops',
        analogy: 'Guessing a number 1–100 by always picking the middle.',
      },
    },
    {
      title: 'O(n) — Linear Time',
      explanation: 'Work grows directly in proportion to n — one single loop.',
      line: 8,
      state: {
        activeCurve: 'O(n)',
        badge: 'Steady Straight Line',
        exampleOps: 'n = 100 → 100 ops  |  n = 10,000 → 10,000 ops',
        analogy: 'Reading every page of a book one by one.',
      },
    },
    {
      title: 'O(n log n) — Linearithmic Time',
      explanation: 'Sweet spot for efficient sorting: Merge Sort and average Quick Sort.',
      line: 11,
      state: {
        activeCurve: 'O(n log n)',
        badge: 'Gentle Curve — Great for Sorting',
        exampleOps: 'n = 1,000 → ~10,000 ops',
        analogy: 'Repeatedly splitting cards in half and merging sorted stacks.',
      },
    },
    {
      title: 'O(n²) — Quadratic Time',
      explanation: 'Nested loops double the work power — skyrockets for large inputs!',
      line: 14,
      state: {
        activeCurve: 'O(n^2)',
        badge: 'Steep Curve — Slow on Big Data',
        exampleOps: 'n = 100 → 10,000 ops  |  n = 10,000 → 100,000,000 ops',
        analogy: 'Everyone in a room shaking hands with everyone else.',
      },
    },
    {
      title: 'Full Big-O Comparison',
      explanation: 'From fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²).',
      line: null,
      state: {
        activeCurve: 'all',
        badge: 'Best → Slowest Growth',
        exampleOps: 'Choosing the right algorithm saves seconds → hours!',
        analogy: 'Always watch out for unnecessary nested loops.',
      },
    },
  ],
};

const code = `void mergeSort(int[] arr, int l, int r) {
    if (l >= r) return;
    int mid = (l + r) / 2;
    mergeSort(arr, l, mid);     // left half
    mergeSort(arr, mid + 1, r); // right half
    merge(arr, l, mid, r);      // merge sorted
}`;

export default {
  id: 'sort-merge',
  title: 'Merge Sort',
  shortTitle: 'Merge Sort',
  group: '8. Sorting Algorithms',
  visualType: 'merge-sort',
  description: 'Divide-and-conquer split tree followed by sorted merging. O(n log n).',
  code,
  autoPlayMs: 2400,
  steps: [
    {
      title: 'Start: Full Unsorted Array',
      explanation: 'Merge Sort splits the array in half recursively until every piece has size 1.',
      line: 1,
      state: {
        phase: 'divide',
        rows: [
          { label: 'Input', groups: [{ vals: [38, 12, 45, 7, 29, 16], tone: 'active' }] },
        ],
        note: 'Size = 6 → split at mid = 3',
      },
    },
    {
      title: 'Split Into Two Halves',
      explanation: 'Divided into left [38, 12, 45] and right [7, 29, 16].',
      line: 4,
      state: {
        phase: 'divide',
        rows: [
          { label: 'Input', groups: [{ vals: [38, 12, 45, 7, 29, 16], tone: 'dim' }] },
          {
            label: 'Split 1',
            groups: [
              { vals: [38, 12, 45], tone: 'active' },
              { vals: [7, 29, 16], tone: 'active' },
            ],
          },
        ],
        note: 'Each half is solved recursively',
      },
    },
    {
      title: 'Split Halves Again',
      explanation: 'Left splits to [38, 12] & [45]; right splits to [7, 29] & [16].',
      line: 5,
      state: {
        phase: 'divide',
        rows: [
          { label: 'Input', groups: [{ vals: [38, 12, 45, 7, 29, 16], tone: 'dim' }] },
          {
            label: 'Split 1',
            groups: [
              { vals: [38, 12, 45], tone: 'dim' },
              { vals: [7, 29, 16], tone: 'dim' },
            ],
          },
          {
            label: 'Split 2',
            groups: [
              { vals: [38, 12], tone: 'active' },
              { vals: [45], tone: 'base' },
              { vals: [7, 29], tone: 'active' },
              { vals: [16], tone: 'base' },
            ],
          },
        ],
        note: 'Single elements [45] and [16] hit base case!',
      },
    },
    {
      title: 'Base Case: Single Elements',
      explanation: 'Every array of size 1 is automatically sorted. Time to merge upward!',
      line: 2,
      state: {
        phase: 'divide',
        rows: [
          {
            label: 'Split 2',
            groups: [
              { vals: [38, 12], tone: 'dim' },
              { vals: [45], tone: 'dim' },
              { vals: [7, 29], tone: 'dim' },
              { vals: [16], tone: 'dim' },
            ],
          },
          {
            label: 'Leaves',
            groups: [
              { vals: [38], tone: 'base' },
              { vals: [12], tone: 'base' },
              { vals: [45], tone: 'base' },
              { vals: [7], tone: 'base' },
              { vals: [29], tone: 'base' },
              { vals: [16], tone: 'base' },
            ],
          },
        ],
        note: 'Divide phase done → begin Conquer (merge)',
      },
    },
    {
      title: 'Merge Left Pair: [38] + [12]',
      explanation: 'Compare 12 < 38 → merge into sorted pair [12, 38].',
      line: 6,
      state: {
        phase: 'merge',
        rows: [
          {
            label: 'Leaves',
            groups: [
              { vals: [38], tone: 'compare' },
              { vals: [12], tone: 'compare' },
              { vals: [45], tone: 'base' },
              { vals: [7], tone: 'dim' },
              { vals: [29], tone: 'dim' },
              { vals: [16], tone: 'dim' },
            ],
          },
          {
            label: 'Merge 1',
            groups: [
              { vals: [12, 38], tone: 'sorted' },
              { vals: [45], tone: 'base' },
            ],
          },
        ],
        note: '12 < 38 → [12, 38]',
      },
    },
    {
      title: 'Merge Right Pair: [7] + [29]',
      explanation: 'Compare 7 < 29 → merge into sorted pair [7, 29].',
      line: 6,
      state: {
        phase: 'merge',
        rows: [
          {
            label: 'Leaves',
            groups: [
              { vals: [38], tone: 'dim' },
              { vals: [12], tone: 'dim' },
              { vals: [45], tone: 'dim' },
              { vals: [7], tone: 'compare' },
              { vals: [29], tone: 'compare' },
              { vals: [16], tone: 'base' },
            ],
          },
          {
            label: 'Merge 1',
            groups: [
              { vals: [12, 38], tone: 'sorted' },
              { vals: [45], tone: 'base' },
              { vals: [7, 29], tone: 'sorted' },
              { vals: [16], tone: 'base' },
            ],
          },
        ],
        note: '7 < 29 → [7, 29]',
      },
    },
    {
      title: 'Merge Left Half: [12, 38] + [45]',
      explanation: 'Take 12, then 38, then 45 → sorted left half [12, 38, 45].',
      line: 6,
      state: {
        phase: 'merge',
        rows: [
          {
            label: 'Merge 1',
            groups: [
              { vals: [12, 38], tone: 'compare' },
              { vals: [45], tone: 'compare' },
              { vals: [7, 29], tone: 'dim' },
              { vals: [16], tone: 'dim' },
            ],
          },
          {
            label: 'Merge 2',
            groups: [
              { vals: [12, 38, 45], tone: 'sorted' },
            ],
          },
        ],
        note: 'Both halves of left side merged in order',
      },
    },
    {
      title: 'Merge Right Half: [7, 29] + [16]',
      explanation: 'Take 7, then 16 (< 29), then 29 → sorted right half [7, 16, 29].',
      line: 6,
      state: {
        phase: 'merge',
        rows: [
          {
            label: 'Merge 1',
            groups: [
              { vals: [12, 38], tone: 'dim' },
              { vals: [45], tone: 'dim' },
              { vals: [7, 29], tone: 'compare' },
              { vals: [16], tone: 'compare' },
            ],
          },
          {
            label: 'Merge 2',
            groups: [
              { vals: [12, 38, 45], tone: 'sorted' },
              { vals: [7, 16, 29], tone: 'sorted' },
            ],
          },
        ],
        note: 'Both halves are now completely sorted!',
      },
    },
    {
      title: 'Final Merge Complete!',
      explanation: 'Pick smallest front element repeatedly: 7, 12, 16, 29, 38, 45.',
      line: 6,
      state: {
        phase: 'done',
        rows: [
          {
            label: 'Merge 2',
            groups: [
              { vals: [12, 38, 45], tone: 'compare' },
              { vals: [7, 16, 29], tone: 'compare' },
            ],
          },
          {
            label: 'Sorted!',
            groups: [
              { vals: [7, 12, 16, 29, 38, 45], tone: 'sorted' },
            ],
          },
        ],
        note: 'Guaranteed O(n log n) in best, average, and worst cases!',
      },
    },
  ],
};

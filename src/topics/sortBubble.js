const INITIAL = [38, 12, 29, 8, 21];

const code = `for (int pass = 0; pass < n - 1; pass++) {
    for (int j = 0; j < n - 1 - pass; j++) {
        if (arr[j] > arr[j + 1]) {
            swap(arr[j], arr[j + 1]);
        }
    }
}`;

function buildSteps() {
  const arr = [...INITIAL];
  const n = arr.length;
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    {
      title: 'Unsorted Input Array',
      explanation: 'Repeatedly compare neighbors and bubble the largest value to the end.',
      line: 1,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        pivot: null,
        passLabel: 'Ready',
        comparisons,
        swaps,
      },
    },
  ];

  for (let pass = 0; pass < n - 1; pass++) {
    for (let j = 0; j < n - 1 - pass; j++) {
      comparisons += 1;
      const shouldSwap = arr[j] > arr[j + 1];

      steps.push({
        title: `Pass ${pass + 1}: Compare ${arr[j]} & ${arr[j + 1]}`,
        explanation: shouldSwap
          ? `${arr[j]} > ${arr[j + 1]} — out of order, swap them!`
          : `${arr[j]} ≤ ${arr[j + 1]} — already in order, no swap.`,
        line: 3,
        state: {
          array: [...arr],
          comparing: [j, j + 1],
          swapping: [],
          sorted: [...sorted],
          pivot: null,
          passLabel: `Pass ${pass + 1}`,
          comparisons,
          swaps,
        },
      });

      if (shouldSwap) {
        swaps += 1;
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({
          title: `Swap → ${arr[j]} & ${arr[j + 1]}`,
          explanation: `Swapped positions ${j} and ${j + 1}. Larger value moved right.`,
          line: 4,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [j, j + 1],
            sorted: [...sorted],
            pivot: null,
            passLabel: `Pass ${pass + 1}`,
            comparisons,
            swaps,
          },
        });
      }
    }
    sorted.push(n - 1 - pass);
  }
  sorted.push(0);

  steps.push({
    title: 'Array Fully Sorted!',
    explanation: `Bubble Sort finished in ${comparisons} comparisons and ${swaps} swaps.`,
    line: 7,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, i) => i),
      pivot: null,
      passLabel: 'Sorted',
      comparisons,
      swaps,
    },
  });

  return steps;
}

export default {
  id: 'sort-bubble',
  title: 'Bubble Sort',
  shortTitle: 'Bubble Sort',
  group: '8. Sorting Algorithms',
  visualType: 'sort-bars',
  description: 'Adjacent swaps bubble the largest value right on each pass. O(n²).',
  code,
  autoPlayMs: 1500,
  steps: buildSteps(),
};

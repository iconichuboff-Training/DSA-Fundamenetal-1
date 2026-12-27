const INITIAL = [29, 10, 44, 14, 18];

const code = `for (int i = 0; i < n - 1; i++) {
    int minIdx = i;
    for (int j = i + 1; j < n; j++) {
        if (arr[j] < arr[minIdx]) minIdx = j;
    }
    swap(arr[i], arr[minIdx]);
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
      explanation: 'Scan the unsorted region to find the minimum, then swap it to the front.',
      line: 1,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        pivot: null,
        pivotLabel: 'min',
        passLabel: 'Ready',
        comparisons,
        swaps,
      },
    },
  ];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      title: `Pass ${i + 1}: Assume min = ${arr[minIdx]}`,
      explanation: `Start scanning from index ${i} to find the smallest remaining value.`,
      line: 2,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [...sorted],
        pivot: minIdx,
        pivotLabel: 'min',
        passLabel: `Pass ${i + 1}`,
        comparisons,
        swaps,
      },
    });

    for (let j = i + 1; j < n; j++) {
      comparisons += 1;
      const isNewMin = arr[j] < arr[minIdx];
      if (isNewMin) minIdx = j;

      steps.push({
        title: isNewMin ? `New Min Found: ${arr[minIdx]}` : `Check ${arr[j]} ≥ ${arr[minIdx]}`,
        explanation: isNewMin
          ? `${arr[j]} is smaller! Update minIdx = ${minIdx}.`
          : `${arr[j]} is not smaller than current min (${arr[minIdx]}).`,
        line: 4,
        state: {
          array: [...arr],
          comparing: [j],
          swapping: [],
          sorted: [...sorted],
          pivot: minIdx,
          pivotLabel: 'min',
          passLabel: `Pass ${i + 1}`,
          comparisons,
          swaps,
        },
      });
    }

    if (minIdx !== i) {
      swaps += 1;
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      sorted.push(i);
      steps.push({
        title: `Swap Min Into Index ${i}`,
        explanation: `Placed ${arr[i]} at its final sorted position ${i}.`,
        line: 6,
        state: {
          array: [...arr],
          comparing: [],
          swapping: [i, minIdx],
          sorted: [...sorted],
          pivot: null,
          pivotLabel: 'min',
          passLabel: `Pass ${i + 1}`,
          comparisons,
          swaps,
        },
      });
    } else {
      sorted.push(i);
      steps.push({
        title: `${arr[i]} Already in Place`,
        explanation: `No swap needed — ${arr[i]} is already the minimum at index ${i}.`,
        line: 6,
        state: {
          array: [...arr],
          comparing: [],
          swapping: [],
          sorted: [...sorted],
          pivot: null,
          pivotLabel: 'min',
          passLabel: `Pass ${i + 1}`,
          comparisons,
          swaps,
        },
      });
    }
  }

  steps.push({
    title: 'Array Fully Sorted!',
    explanation: `Selection Sort finished with ${comparisons} comparisons and only ${swaps} swaps.`,
    line: 7,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, i) => i),
      pivot: null,
      pivotLabel: 'min',
      passLabel: 'Sorted',
      comparisons,
      swaps,
    },
  });

  return steps;
}

export default {
  id: 'sort-selection',
  title: 'Selection Sort',
  shortTitle: 'Selection Sort',
  group: '8. Sorting Algorithms',
  visualType: 'sort-bars',
  description: 'Select minimum from unsorted part and swap to front. O(n²).',
  code,
  autoPlayMs: 1600,
  steps: buildSteps(),
};

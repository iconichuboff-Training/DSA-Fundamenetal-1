const INITIAL = [29, 10, 45, 16, 37, 22];

const code = `void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);  // left
        quickSort(arr, p + 1, high); // right
    }
}
// Pivot = arr[high]; move <= pivot to the left`;

function buildSteps() {
  const arr = [...INITIAL];
  const sorted = new Set();
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    {
      title: 'Quick Sort Start',
      explanation: 'Pick a pivot, partition smaller values left & larger right, then recurse.',
      line: 1,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [],
        pivot: null,
        pivotLabel: 'pivot',
        activeRange: [0, arr.length - 1],
        passLabel: 'Ready',
        comparisons,
        swaps,
      },
    },
  ];

  function quickSort(low, high) {
    if (low >= high) {
      if (low === high && !sorted.has(low)) {
        sorted.add(low);
        steps.push({
          title: `Single Element ${arr[low]} Sorted`,
          explanation: `Sub-array [${low}..${high}] has size 1, so ${arr[low]} is in final spot.`,
          line: 2,
          state: {
            array: [...arr],
            comparing: [],
            swapping: [],
            sorted: [...sorted],
            pivot: null,
            pivotLabel: 'pivot',
            activeRange: null,
            passLabel: 'Base Case',
            comparisons,
            swaps,
          },
        });
      }
      return;
    }

    const pivotVal = arr[high];
    steps.push({
      title: `Pick Pivot = ${pivotVal} [${low}..${high}]`,
      explanation: `Partition range [${low}..${high}] around pivot ${pivotVal} (index ${high}).`,
      line: 3,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [...sorted],
        pivot: high,
        pivotLabel: 'pivot',
        activeRange: [low, high],
        passLabel: `Pivot ${pivotVal}`,
        comparisons,
        swaps,
      },
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      comparisons += 1;
      const isSmall = arr[j] <= pivotVal;

      steps.push({
        title: `Compare ${arr[j]} vs pivot ${pivotVal}`,
        explanation: isSmall
          ? `${arr[j]} ≤ ${pivotVal} — belongs on the LEFT side.`
          : `${arr[j]} > ${pivotVal} — stays on the RIGHT side.`,
        line: 8,
        state: {
          array: [...arr],
          comparing: [j],
          swapping: [],
          sorted: [...sorted],
          pivot: high,
          pivotLabel: 'pivot',
          activeRange: [low, high],
          passLabel: `Pivot ${pivotVal}`,
          comparisons,
          swaps,
        },
      });

      if (isSmall) {
        i += 1;
        if (i !== j) {
          swaps += 1;
          [arr[i], arr[j]] = [arr[j], arr[i]];
          steps.push({
            title: `Swap ${arr[i]} & ${arr[j]}`,
            explanation: `Moved smaller element ${arr[i]} left of partition boundary.`,
            line: 8,
            state: {
              array: [...arr],
              comparing: [],
              swapping: [i, j],
              sorted: [...sorted],
              pivot: high,
              pivotLabel: 'pivot',
              activeRange: [low, high],
              passLabel: `Pivot ${pivotVal}`,
              comparisons,
              swaps,
            },
          });
        }
      }
    }

    const pIdx = i + 1;
    if (pIdx !== high) {
      swaps += 1;
      [arr[pIdx], arr[high]] = [arr[high], arr[pIdx]];
    }
    sorted.add(pIdx);

    steps.push({
      title: `Pivot ${pivotVal} Locked at Index ${pIdx}!`,
      explanation: `Left side is ≤ ${pivotVal}, right side is > ${pivotVal}. Recurse on both halves.`,
      line: 4,
      state: {
        array: [...arr],
        comparing: [],
        swapping: pIdx !== high ? [pIdx, high] : [],
        sorted: [...sorted],
        pivot: pIdx,
        pivotLabel: 'pivot',
        activeRange: [low, high],
        passLabel: `p = ${pIdx}`,
        comparisons,
        swaps,
      },
    });

    quickSort(low, pIdx - 1);
    quickSort(pIdx + 1, high);
  }

  quickSort(0, arr.length - 1);

  steps.push({
    title: 'Array Fully Sorted!',
    explanation: `Quick Sort complete in ${comparisons} comparisons and ${swaps} swaps.`,
    line: 6,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: arr.length }, (_, k) => k),
      pivot: null,
      pivotLabel: 'pivot',
      activeRange: null,
      passLabel: 'Sorted',
      comparisons,
      swaps,
    },
  });

  return steps;
}

export default {
  id: 'sort-quick',
  title: 'Quick Sort',
  shortTitle: 'Quick Sort',
  group: '8. Sorting Algorithms',
  visualType: 'sort-bars',
  description: 'Partition around a pivot and recursively sort sub-arrays. Avg O(n log n).',
  code,
  autoPlayMs: 1600,
  steps: buildSteps(),
};

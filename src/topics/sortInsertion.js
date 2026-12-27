const INITIAL = [24, 12, 35, 9, 19];

const code = `for (int i = 1; i < n; i++) {
    int key = arr[i];
    int j = i - 1;
    while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j]; // shift right
        j--;
    }
    arr[j + 1] = key; // insert key
}`;

function buildSteps() {
  const arr = [...INITIAL];
  const n = arr.length;
  let comparisons = 0;
  let shifts = 0;

  const steps = [
    {
      title: 'Index 0 Starts Sorted',
      explanation: 'Lift each key one by one, shift larger items right, and insert into place.',
      line: 1,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: [0],
        pivot: null,
        pivotLabel: 'key',
        passLabel: 'Ready',
        comparisons,
        swaps: shifts,
        keyBanner: null,
      },
    },
  ];

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      title: `Pick key = ${key} (index ${i})`,
      explanation: `Lift ${key} out and compare backward against the sorted left region.`,
      line: 2,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i }, (_, k) => k),
        pivot: i,
        pivotLabel: 'key',
        passLabel: `key = ${key}`,
        comparisons,
        swaps: shifts,
        keyBanner: `Lifted key = ${key}`,
      },
    });

    while (j >= 0) {
      comparisons += 1;
      if (arr[j] > key) {
        shifts += 1;
        steps.push({
          title: `Shift ${arr[j]} Right`,
          explanation: `${arr[j]} > key (${key}), so slide ${arr[j]} into index ${j + 1}.`,
          line: 5,
          state: {
            array: [...arr],
            comparing: [j],
            swapping: [j + 1],
            sorted: Array.from({ length: i }, (_, k) => k),
            pivot: null,
            pivotLabel: 'key',
            passLabel: `key = ${key}`,
            comparisons,
            swaps: shifts,
            keyBanner: `Holding key = ${key}`,
          },
        });
        arr[j + 1] = arr[j];
        j -= 1;
      } else {
        steps.push({
          title: `Stop: ${arr[j]} ≤ ${key}`,
          explanation: `Found insertion spot right after ${arr[j]} (at index ${j + 1}).`,
          line: 4,
          state: {
            array: [...arr],
            comparing: [j],
            swapping: [],
            sorted: Array.from({ length: i }, (_, k) => k),
            pivot: null,
            pivotLabel: 'key',
            passLabel: `key = ${key}`,
            comparisons,
            swaps: shifts,
            keyBanner: `Insert key = ${key} at index ${j + 1}`,
          },
        });
        break;
      }
    }

    arr[j + 1] = key;
    steps.push({
      title: `Insert key ${key} at Index ${j + 1}`,
      explanation: `Left region [0..${i}] is now sorted!`,
      line: 8,
      state: {
        array: [...arr],
        comparing: [],
        swapping: [],
        sorted: Array.from({ length: i + 1 }, (_, k) => k),
        pivot: j + 1,
        pivotLabel: 'key',
        passLabel: `Sorted 0..${i}`,
        comparisons,
        swaps: shifts,
        keyBanner: `Inserted ${key} at [${j + 1}]`,
      },
    });
  }

  steps.push({
    title: 'Array Fully Sorted!',
    explanation: `Insertion Sort complete: ${comparisons} comparisons, ${shifts} shifts.`,
    line: 9,
    state: {
      array: [...arr],
      comparing: [],
      swapping: [],
      sorted: Array.from({ length: n }, (_, k) => k),
      pivot: null,
      pivotLabel: 'key',
      passLabel: 'Sorted',
      comparisons,
      swaps: shifts,
      keyBanner: null,
    },
  });

  return steps;
}

export default {
  id: 'sort-insertion',
  title: 'Insertion Sort',
  shortTitle: 'Insertion Sort',
  group: '8. Sorting Algorithms',
  visualType: 'sort-bars',
  description: 'Lift key, shift larger items right, and insert into position. O(n²).',
  code,
  autoPlayMs: 1700,
  steps: buildSteps(),
};

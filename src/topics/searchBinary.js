const ARR = [4, 11, 18, 25, 32, 47, 56, 72];
const TARGET = 47;

const code = `int[] arr = {4, 11, 18, 25, 32, 47, 56, 72};
int low = 0, high = arr.length - 1, target = 47;
while (low <= high) {
    int mid = (low + high) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
}
return -1;`;

function buildSteps() {
  const steps = [
    {
      title: 'Sorted Array Required',
      explanation: 'Binary Search halves the search range every step. Array must be sorted!',
      line: 2,
      state: {
        algo: 'binary',
        arr: ARR,
        target: TARGET,
        low: 0,
        high: ARR.length - 1,
        mid: null,
        eliminated: [],
        found: -1,
        comparisons: 0,
      },
    },
  ];

  let low = 0;
  let high = ARR.length - 1;
  const eliminated = new Set();
  let comparisons = 0;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    comparisons += 1;

    steps.push({
      title: `Calculate mid = (${low} + ${high}) / 2 = ${mid}`,
      explanation: `Inspect middle element arr[${mid}] = ${ARR[mid]} against target ${TARGET}.`,
      line: 4,
      state: {
        algo: 'binary',
        arr: ARR,
        target: TARGET,
        low,
        high,
        mid,
        eliminated: [...eliminated],
        found: -1,
        comparisons,
      },
    });

    if (ARR[mid] === TARGET) {
      steps.push({
        title: `Found ${TARGET} at Index ${mid}!`,
        explanation: `arr[${mid}] == ${TARGET}! Found in only ${comparisons} comparisons (O(log n)).`,
        line: 5,
        state: {
          algo: 'binary',
          arr: ARR,
          target: TARGET,
          low,
          high,
          mid,
          eliminated: [...eliminated],
          found: mid,
          comparisons,
        },
      });
      break;
    } else if (ARR[mid] < TARGET) {
      for (let k = low; k <= mid; k++) eliminated.add(k);
      const nextLow = mid + 1;
      steps.push({
        title: `${ARR[mid]} < ${TARGET} → Go Right`,
        explanation: `Eliminate left half [${low}..${mid}]. Update low = ${nextLow}.`,
        line: 6,
        state: {
          algo: 'binary',
          arr: ARR,
          target: TARGET,
          low: nextLow,
          high,
          mid: null,
          eliminated: [...eliminated],
          found: -1,
          comparisons,
        },
      });
      low = nextLow;
    } else {
      for (let k = mid; k <= high; k++) eliminated.add(k);
      const nextHigh = mid - 1;
      steps.push({
        title: `${ARR[mid]} > ${TARGET} → Go Left`,
        explanation: `Eliminate right half [${mid}..${high}]. Update high = ${nextHigh}.`,
        line: 7,
        state: {
          algo: 'binary',
          arr: ARR,
          target: TARGET,
          low,
          high: nextHigh,
          mid: null,
          eliminated: [...eliminated],
          found: -1,
          comparisons,
        },
      });
      high = nextHigh;
    }
  }

  return steps;
}

export default {
  id: 'search-binary',
  title: 'Binary Search',
  shortTitle: 'Binary Search',
  group: '7. Search Algorithms',
  visualType: 'search',
  description: 'Halve sorted search space using low, mid, high pointers. Time: O(log n).',
  code,
  autoPlayMs: 2100,
  steps: buildSteps(),
};

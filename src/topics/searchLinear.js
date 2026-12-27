const ARR = [18, 7, 32, 11, 25, 40];
const TARGET = 25;

const code = `int[] arr = {18, 7, 32, 11, 25, 40};
int target = 25;
for (int i = 0; i < arr.length; i++) {
    if (arr[i] == target) {
        return i; // found!
    }
}
return -1; // not found`;

function buildSteps() {
  const steps = [
    {
      title: 'Start Linear Search',
      explanation: 'Scan the array left-to-right checking each value against target = 25.',
      line: 2,
      state: {
        algo: 'linear',
        arr: ARR,
        target: TARGET,
        current: null,
        checked: [],
        eliminated: [],
        found: -1,
        comparisons: 0,
      },
    },
  ];

  const checked = [];
  let comparisons = 0;

  for (let i = 0; i < ARR.length; i++) {
    comparisons += 1;
    const isMatch = ARR[i] === TARGET;

    steps.push({
      title: isMatch ? `Found at Index ${i}!` : `Compare arr[${i}] = ${ARR[i]}`,
      explanation: isMatch
        ? `arr[${i}] (${ARR[i]}) == ${TARGET}! Found in ${comparisons} comparisons.`
        : `${ARR[i]} ≠ ${TARGET}. Mark checked and move right.`,
      line: isMatch ? 5 : 4,
      state: {
        algo: 'linear',
        arr: ARR,
        target: TARGET,
        current: i,
        checked: [...checked],
        eliminated: [],
        found: isMatch ? i : -1,
        comparisons,
      },
    });

    if (isMatch) break;
    checked.push(i);
  }

  return steps;
}

export default {
  id: 'search-linear',
  title: 'Linear Search',
  shortTitle: 'Linear Search',
  group: '7. Search Algorithms',
  visualType: 'search',
  description: 'Check elements left-to-right counting comparisons. Time: O(n).',
  code,
  autoPlayMs: 1800,
  steps: buildSteps(),
};

const ARR = [2, 7, 4, 5, 11];
const TARGET = 9;

const code = `int[] arr = {2, 7, 4, 5, 11};
int target = 9;
for (int i = 0; i < arr.length; i++) {
    for (int j = i + 1; j < arr.length; j++) {
        if (arr[i] + arr[j] == target) {
            System.out.println(arr[i] + " + " + arr[j]);
        }
    }
}`;

function buildSteps() {
  const steps = [
    {
      title: 'Setup Array & Target',
      explanation: 'Goal: check every unique pair (i, j) whose sum equals target = 9.',
      line: 1,
      state: {
        arr: ARR,
        target: TARGET,
        i: null,
        j: null,
        sum: null,
        matched: null,
        matches: [],
        checks: 0,
      },
    },
    {
      title: 'Set Target Value = 9',
      explanation: 'Nested loops test pairs where j always starts at i + 1 to avoid repeats.',
      line: 2,
      state: {
        arr: ARR,
        target: TARGET,
        i: null,
        j: null,
        sum: null,
        matched: null,
        matches: [],
        checks: 0,
      },
    },
  ];

  const matches = [];
  let checks = 0;

  for (let i = 0; i < ARR.length; i++) {
    for (let j = i + 1; j < ARR.length; j++) {
      checks += 1;
      const sum = ARR[i] + ARR[j];
      const matched = sum === TARGET;

      steps.push({
        title: `Check Pair (i=${i}, j=${j})`,
        explanation: matched
          ? `if (${ARR[i]} + ${ARR[j]} == 9) → TRUE! Match found.`
          : `if (${ARR[i]} + ${ARR[j]} == 9) → FALSE (${sum} ≠ 9). Move j forward.`,
        line: 5,
        state: {
          arr: ARR,
          target: TARGET,
          i,
          j,
          sum,
          matched,
          matches: [...matches],
          checks,
        },
      });

      if (matched) {
        matches.push({ i, j, a: ARR[i], b: ARR[j] });
        steps.push({
          title: `Collect Match: (${ARR[i]}, ${ARR[j]})`,
          explanation: `Prints "${ARR[i]} + ${ARR[j]}" and saves the matching pair.`,
          line: 6,
          state: {
            arr: ARR,
            target: TARGET,
            i,
            j,
            sum,
            matched: true,
            matches: [...matches],
            checks,
            justAdded: true,
          },
        });
      }
    }
  }

  steps.push({
    title: 'All Pairs Checked',
    explanation: `Checked ${checks} pairs total. Found ${matches.length} matching combinations: (2, 7) and (4, 5).`,
    line: 9,
    state: {
      arr: ARR,
      target: TARGET,
      i: null,
      j: null,
      sum: null,
      matched: null,
      matches: [...matches],
      checks,
      done: true,
    },
  });

  return steps;
}

export default {
  id: 'control-statements-two-sum',
  title: 'for & if: Two-Sum Pairs',
  shortTitle: 'for + if Two Sum',
  group: '2. Control Statements',
  visualType: 'two-sum',
  description: 'Nested for loops + if condition finding all pairs that sum to 9.',
  code,
  autoPlayMs: 1700,
  steps: buildSteps(),
};

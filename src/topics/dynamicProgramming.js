const code = `int fib(int n) {
    int[] dp = new int[n + 1];
    dp[0] = 0;
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}`;

function buildSteps() {
  const dp = [0, 1, null, null, null, null, null];

  const steps = [
    {
      title: 'Why Dynamic Programming?',
      explanation: 'Naive recursion repeats the same work over and over (e.g., fib(2) called 3×).',
      line: 1,
      state: {
        mode: 'overlap',
        dp: [...dp],
        active: null,
        sources: [],
        formula: null,
        badge: 'Overlapping Subproblems',
        note: 'DP Rule: Solve each subproblem once and save it in a table!',
      },
    },
    {
      title: 'Base Cases: dp[0] = 0, dp[1] = 1',
      explanation: 'Fill the two known starting answers before running the loop.',
      line: 3,
      state: {
        mode: 'table',
        dp: [0, 1, null, null, null, null, null],
        active: null,
        baseCases: [0, 1],
        sources: [],
        formula: 'Base: dp[0] = 0, dp[1] = 1',
        badge: 'Initialize Table',
      },
    },
  ];

  const current = [0, 1, null, null, null, null, null];
  for (let i = 2; i <= 6; i++) {
    const prev1 = current[i - 1];
    const prev2 = current[i - 2];
    const val = prev1 + prev2;
    current[i] = val;

    steps.push({
      title: `Fill dp[${i}] = ${val}`,
      explanation: `Reuse saved values: dp[${i - 1}] (${prev1}) + dp[${i - 2}] (${prev2}) = ${val}.`,
      line: 6,
      state: {
        mode: 'table',
        dp: [...current],
        active: i,
        baseCases: [0, 1],
        sources: [i - 1, i - 2],
        formula: `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${prev1} + ${prev2} = ${val}`,
        badge: `Step i = ${i}`,
      },
    });
  }

  steps.push({
    title: 'Answer: fib(6) = 8 in O(n)!',
    explanation: 'Stored every answer once — turned slow O(2ⁿ) recursion into fast O(n) DP.',
    line: 8,
    state: {
      mode: 'done',
      dp: [...current],
      active: 6,
      baseCases: [0, 1],
      sources: [],
      formula: 'return dp[6] → 8',
      badge: 'Time: O(n) • Space: O(n)',
      comparison: {
        slow: 'Naive Recursion: 25 calls  (O(2ⁿ))',
        fast: 'DP Table: 7 steps  (O(n))',
      },
    },
  });

  return steps;
}

export default {
  id: 'dynamic-programming',
  title: 'Dynamic Programming',
  shortTitle: 'Dynamic Prog.',
  group: '4. Dynamic Programming',
  visualType: 'dp-table',
  definition: 'Break a big problem into overlapping subproblems and store each solved answer in a DP table so work is never repeated.',
  description: 'Fibonacci DP table beating repeated recursion from O(2ⁿ) to O(n).',
  code,
  autoPlayMs: 2100,
  steps: buildSteps(),
};

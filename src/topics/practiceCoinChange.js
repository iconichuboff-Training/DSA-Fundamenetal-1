const COINS = [1, 3, 4];
const AMOUNT = 6;

function buildSteps() {
  const dp = Array(AMOUNT + 1).fill(Infinity);
  const picked = Array(AMOUNT + 1).fill(null);
  dp[0] = 0;

  const steps = [
    {
      title: 'Problem: Make Amount 6 (Fewest Coins)',
      explanation: 'Coins are {1, 3, 4}. Greedy picks 4 + 1 + 1 (3 coins) — can we beat that?',
      line: null,
      state: {
        coins: COINS,
        amount: AMOUNT,
        dp: dp.map((v) => (v === Infinity ? '∞' : v)),
        current: null,
        options: [],
        greedyTrap: true,
        badge: 'Coins: {1, 3, 4} • Target: 6',
        hint: 'Try picking the best answer for every smaller amount 0 → 6!',
      },
    },
    {
      title: 'Initialize DP Table',
      explanation: 'To make amount 0 we need 0 coins. Start all other amounts at ∞ (unknown).',
      line: null,
      state: {
        coins: COINS,
        amount: AMOUNT,
        dp: dp.map((v) => (v === Infinity ? '∞' : v)),
        current: 0,
        options: [],
        badge: 'Base: dp[0] = 0',
        hint: 'Each box dp[a] stores the minimum coins needed to make amount a.',
      },
    },
  ];

  for (let a = 1; a <= AMOUNT; a++) {
    const options = [];
    let best = Infinity;
    let bestCoin = null;

    for (const coin of COINS) {
      if (coin <= a && dp[a - coin] !== Infinity) {
        const cand = 1 + dp[a - coin];
        options.push({
          coin,
          rem: a - coin,
          prev: dp[a - coin],
          total: cand,
          isBest: false,
        });
        if (cand < best) {
          best = cand;
          bestCoin = coin;
        }
      }
    }

    // Mark winning options (first matching minimum)
    let marked = false;
    for (const opt of options) {
      if (!marked && opt.total === best) {
        opt.isBest = true;
        marked = true;
      }
    }

    dp[a] = best;
    picked[a] = bestCoin;

    const combo = [];
    let trace = a;
    while (trace > 0 && picked[trace] !== null) {
      combo.push(picked[trace]);
      trace -= picked[trace];
    }

    steps.push({
      title: `Amount ${a} → Min ${best} coin${best > 1 ? 's' : ''}`,
      explanation: `Best way to make ${a}: pick coin ${bestCoin} + best(${a - bestCoin}) = ${best} coin${best > 1 ? 's' : ''} (${combo.join(' + ')}).`,
      line: null,
      state: {
        coins: COINS,
        amount: AMOUNT,
        dp: dp.map((v) => (v === Infinity ? '∞' : v)),
        current: a,
        options,
        bestCoin,
        bestVal: best,
        combo,
        badge: `dp[${a}] = ${best}`,
        hint: options.length > 1
          ? `Compare all fitting coins and keep the smallest count!`
          : `Only coin ${bestCoin} fits into amount ${a}.`,
      },
    });
  }

  steps.push({
    title: 'Optimal Answer: 2 Coins (3 + 3)!',
    explanation: 'DP beats Greedy! 3 + 3 = 6 uses only 2 coins instead of Greedy’s 3 coins (4 + 1 + 1).',
    line: null,
    state: {
      coins: COINS,
      amount: AMOUNT,
      dp: dp.map((v) => (v === Infinity ? '∞' : v)),
      current: 6,
      options: [],
      done: true,
      combo: [3, 3],
      badge: 'Answer: 2 Coins',
      hint: 'Now challenge students on the board to write this loop in Java!',
    },
  });

  return steps;
}

export default {
  id: 'practice-coin-change',
  title: 'Coin Change Problem',
  shortTitle: 'Coin Change',
  group: '5. Practice Question',
  visualType: 'coin-change',
  definition: 'Find the minimum number of coins from a given set needed to add up to a target amount — a classic DP problem where Greedy can fail.',
  description: 'Logic-only visual: minimum coins from {1, 3, 4} to make amount 6.',
  code: null,
  autoPlayMs: 2400,
  steps: buildSteps(),
};

const ARR = [3, 8, 5, 11, 4];
const TARGET = 12;

function buildSteps() {
  const steps = [
    {
      title: 'Problem: Find 2 Numbers That Add to 12',
      explanation: 'Given [3, 8, 5, 11, 4], find two numbers whose sum equals 12. Think logically — no code yet!',
      line: null,
      state: {
        arr: ARR,
        target: TARGET,
        first: null,
        second: null,
        sum: null,
        matched: null,
        hint: 'Strategy: Pick one number, then test every number after it.',
        foundPair: null,
        tries: 0,
      },
    },
  ];

  let tries = 0;
  let foundPair = null;

  for (let i = 0; i < ARR.length && !foundPair; i++) {
    for (let j = i + 1; j < ARR.length && !foundPair; j++) {
      tries += 1;
      const a = ARR[i];
      const b = ARR[j];
      const sum = a + b;
      const matched = sum === TARGET;

      let hint;
      if (matched) {
        hint = `Exact match! ${a} + ${b} = ${TARGET}.`;
        foundPair = { i, j, a, b };
      } else if (sum < TARGET) {
        hint = `${sum} is smaller than ${TARGET} — try the next partner.`;
      } else {
        hint = `${sum} is greater than ${TARGET} — try the next partner.`;
      }

      steps.push({
        title: matched ? `Match Found: ${a} + ${b} = ${TARGET}!` : `Try ${a} + ${b}`,
        explanation: matched
          ? `${a} (pos ${i}) + ${b} (pos ${j}) equals ${TARGET}! Pair found in ${tries} tries.`
          : `${a} + ${b} = ${sum}, which is ${sum < TARGET ? 'less' : 'more'} than ${TARGET}.`,
        line: null,
        state: {
          arr: ARR,
          target: TARGET,
          first: i,
          second: j,
          sum,
          matched,
          hint,
          foundPair,
          tries,
        },
      });
    }
  }

  if (foundPair) {
    steps.push({
      title: 'Answer Confirmed',
      explanation: `The two numbers in the array that sum to ${TARGET} are ${foundPair.a} and ${foundPair.b} (indices ${foundPair.i} and ${foundPair.j}).`,
      line: null,
      state: {
        arr: ARR,
        target: TARGET,
        first: foundPair.i,
        second: foundPair.j,
        sum: TARGET,
        matched: true,
        hint: 'Now explain on the board how to turn this logic into code!',
        foundPair,
        tries,
        done: true,
      },
    });
  }

  return steps;
}

export default {
  id: 'practice-sum-two-numbers',
  title: 'Pair Sum Equals Target in Array',
  shortTitle: 'Pair Sum in Array',
  group: '4. Practice Questions',
  visualType: 'practice-sum',
  description: 'Logic-only visual: find two numbers in an array whose sum equals the target.',
  code: null,
  autoPlayMs: 2100,
  steps: buildSteps(),
};

const NUMS = [14, 28, 42, 56, 70];
const TARGET = 56;

const code = `int[] nums = {14, 28, 42, 56, 70};
int target = 56;
int foundIndex = -1;
for (int i = 0; i < nums.length; i++) {
    if (nums[i] == target) {
        foundIndex = i;
        break;
    }
}
System.out.println("Index: " + foundIndex);`;

export default {
  id: 'arrays-index',
  title: 'Arrays & Finding Index',
  shortTitle: 'Array Index',
  group: '3. Arrays',
  visualType: 'arrays-index',
  description: 'Zero-based contiguous memory boxes and finding a target’s index.',
  code,
  autoPlayMs: 1900,
  steps: [
    {
      title: 'Contiguous Memory Boxes',
      explanation: 'Arrays store values side-by-side with zero-based indices: 0, 1, 2, 3, 4.',
      line: 1,
      state: {
        nums: NUMS,
        target: TARGET,
        current: null,
        foundIndex: -1,
        checked: [],
        status: 'init',
      },
    },
    {
      title: 'Set target = 56 & foundIndex = -1',
      explanation: 'We start with foundIndex = -1 as a sentinel meaning "not found yet".',
      line: 3,
      state: {
        nums: NUMS,
        target: TARGET,
        current: null,
        foundIndex: -1,
        checked: [],
        status: 'init',
      },
    },
    {
      title: 'Check Index i = 0',
      explanation: 'nums[0] is 14, which is not equal to 56. Keep scanning.',
      line: 5,
      state: {
        nums: NUMS,
        target: TARGET,
        current: 0,
        foundIndex: -1,
        checked: [0],
        status: 'miss',
      },
    },
    {
      title: 'Check Index i = 1',
      explanation: 'nums[1] is 28 ≠ 56. Move index pointer i to 2.',
      line: 5,
      state: {
        nums: NUMS,
        target: TARGET,
        current: 1,
        foundIndex: -1,
        checked: [0, 1],
        status: 'miss',
      },
    },
    {
      title: 'Check Index i = 2',
      explanation: 'nums[2] is 42 ≠ 56. Move index pointer i to 3.',
      line: 5,
      state: {
        nums: NUMS,
        target: TARGET,
        current: 2,
        foundIndex: -1,
        checked: [0, 1, 2],
        status: 'miss',
      },
    },
    {
      title: 'Match at Index i = 3!',
      explanation: 'nums[3] == 56 is TRUE! Notice: value is 56, index is 3.',
      line: 5,
      state: {
        nums: NUMS,
        target: TARGET,
        current: 3,
        foundIndex: -1,
        checked: [0, 1, 2],
        status: 'match',
      },
    },
    {
      title: 'Store foundIndex = 3 & break',
      explanation: 'Save index 3 into foundIndex and exit the loop immediately.',
      line: 6,
      state: {
        nums: NUMS,
        target: TARGET,
        current: 3,
        foundIndex: 3,
        checked: [0, 1, 2],
        status: 'found',
      },
    },
    {
      title: 'Output: Index: 3',
      explanation: 'Prints "Index: 3" — the position of 56 inside the array.',
      line: 10,
      state: {
        nums: NUMS,
        target: TARGET,
        current: null,
        foundIndex: 3,
        checked: [0, 1, 2],
        status: 'done',
      },
    },
  ],
};
